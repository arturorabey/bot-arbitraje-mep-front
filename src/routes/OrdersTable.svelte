<script lang="ts">
	import type { Order } from "$lib/types";

  type Params = {
    orders: Order[];
  };

  let params: Params = $props()
</script>

<div class="p-4">
  <h2 class="text-xl">Tabla de Órdenes</h2>
  <table class="table">
    <thead>
      <tr>
        <th>Ticker</th>
        <th>Action</th>
        <th>Quantity</th>
        <th>Price</th>
        <th>cost</th>
      </tr>
    </thead>
    <tbody>
      {#each params.orders as {ticker, action, quantity, price, cost}}
        <tr>
          <td>{ticker}</td>
          <td>{action}</td>
          <td>{quantity}</td>
          <td>{price}</td>
          <td>{cost}</td>
        </tr>
      {/each}
  </table>
</div>