<script lang="ts">
  import type {MepRow} from "../lib/types.ts";
  type Props = {data: MepRow[]};
  let {data}:Props = $props();
</script>

<div class="p-4">
  <h2 class="text-xl">Tabla de Arbitraje</h2>
  <table class="table">
    <thead>
      <tr>
        <th>Ticker</th>
        <th>Bid</th>
        <th>Ask</th>
      </tr>
    </thead>
    <tbody>
      {#each data as {ticker, bid, ask}}
        <tr>
          <td>{ticker}</td>
          <td>{bid}</td>
          <td>{ask}</td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>