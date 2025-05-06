<script lang="ts">
  import type {MepRow} from "../lib/types.ts";
  type Props = {ordered_ask: MepRow[], ordered_bid: MepRow[]};
  let {ordered_ask, ordered_bid}:Props = $props();
  ordered_bid.reverse()
</script>

<div class="p-4">
  <h2 class="text-xl">Tabla de Arbitraje</h2>
  <table class="table">
    <thead>
      <tr>
        <th>Ticker</th>
        <th>Bid</th>
        <!-- <th>Ask</th> -->
        <th>Ask</th>
        <!-- <th>Bid</th> -->
        <th>Ticker</th>
      </tr>
    </thead>
    <tbody>
      {#each ordered_bid as _, i}
        <tr>
          <td>{ordered_bid[i].ticker}</td>
          <td>{ordered_bid[i].bid.toFixed(2)}</td>
          <!-- <td>{ordered_bid[i].ask.toFixed(2)}</td> -->
          <td>{ordered_ask[i].ask.toFixed(2)}</td>
          <!-- <td>{ordered_ask[i].bid.toFixed(2)}</td> -->
          <td>{ordered_ask[i].ticker}</td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>