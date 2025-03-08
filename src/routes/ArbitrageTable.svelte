<script lang="ts">
  import type {MepRow} from "../lib/types.ts";
  type Props = {data: MepRow[]};
  let {data}:Props = $props();
</script>

<table>
  <thead>
    <tr>
      <th>Ticker</th>
      <th>Bid</th>
      <th>Ask</th>
    </tr>
  </thead>
  <tbody>
    {#each data as [ticker, bid, ask]}
      <tr>
        <td>{ticker}</td>
        <td>{bid}</td>
        <td>{ask}</td>
      </tr>
    {/each}
  </tbody>
</table>

<style>
  table {
    width: 100%;
    border-collapse: collapse;
  }

  th, td {
    border: 1px solid black;
    padding: 8px;
  }

  th {
    background-color: #f2f2f2;
  }
</style>