ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS stock_released boolean NOT NULL DEFAULT false;

DROP POLICY IF EXISTS orders_insert_own ON public.orders;
DROP POLICY IF EXISTS order_items_insert_own ON public.order_items;
REVOKE INSERT ON public.orders FROM authenticated, anon;
REVOKE INSERT ON public.order_items FROM authenticated, anon;

CREATE OR REPLACE FUNCTION public.place_order(p_order jsonb, p_items jsonb, p_take_stock boolean)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_order uuid;
  v_item jsonb;
  v_qty integer;
BEGIN
  IF p_take_stock THEN
    FOR v_item IN SELECT * FROM jsonb_array_elements(p_items) LOOP
      IF (v_item->>'is_listing')::boolean THEN
        v_qty := (v_item->>'qty')::integer;
        UPDATE public.vendor_products
           SET stock = stock - v_qty
         WHERE id = (v_item->>'product_id')::uuid
           AND status = 'active'
           AND stock >= v_qty;
        IF NOT FOUND THEN
          RAISE EXCEPTION 'Not enough stock left for %', v_item->>'product_name';
        END IF;
      END IF;
    END LOOP;
  END IF;

  INSERT INTO public.orders (
    buyer_id, buyer_name, buyer_phone, buyer_email, delivery_address, payment_method,
    total_amount, currency, status, payment_status, gateway, gateway_txn_ref, stock_released
  ) VALUES (
    (p_order->>'buyer_id')::uuid, p_order->>'buyer_name', p_order->>'buyer_phone',
    p_order->>'buyer_email', p_order->>'delivery_address', p_order->>'payment_method',
    (p_order->>'total_amount')::numeric, 'PKR', p_order->>'status', p_order->>'payment_status',
    p_order->>'gateway', p_order->>'gateway_txn_ref', NOT p_take_stock
  ) RETURNING id INTO v_order;

  INSERT INTO public.order_items (order_id, product_id, product_name, unit_price, qty, vendor_name, image_url)
  SELECT v_order, i->>'product_id', i->>'product_name', (i->>'unit_price')::numeric,
         (i->>'qty')::integer, i->>'vendor_name', i->>'image_url'
    FROM jsonb_array_elements(p_items) AS i;

  RETURN v_order;
END;
$$;

CREATE OR REPLACE FUNCTION public.release_order_stock(p_order uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.orders SET stock_released = true WHERE id = p_order AND stock_released = false;
  IF NOT FOUND THEN
    RETURN false;
  END IF;
  UPDATE public.vendor_products vp
     SET stock = vp.stock + oi.total
    FROM (SELECT product_id, sum(qty)::integer AS total FROM public.order_items WHERE order_id = p_order GROUP BY product_id) oi
   WHERE vp.id::text = oi.product_id;
  RETURN true;
END;
$$;

REVOKE ALL ON FUNCTION public.place_order(jsonb, jsonb, boolean) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.release_order_stock(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.place_order(jsonb, jsonb, boolean) TO service_role;
GRANT EXECUTE ON FUNCTION public.release_order_stock(uuid) TO service_role;