<script lang="ts">
  type Order = {
    ticker: string;
    action: string;
    quantity: number;
    price: number;
    total: number;
  };

  type Params = {
    orders: Order[];
  };

  let params: Params = $props()
</script>
<table>
  <thead>
    <tr>
      <th>Ticker</th>
      <th>Action</th>
      <th>Quantity</th>
      <th>Price</th>
      <th>Total</th>
    </tr>
  </thead>
  <tbody>
    {#each params.orders as {ticker, action, quantity, price, total}}
      <tr>
        <td>{ticker}</td>
        <td>{action}</td>
        <td>{quantity}</td>
        <td>{price}</td>
        <td>{total}</td>
      </tr>
    {/each}
</table>