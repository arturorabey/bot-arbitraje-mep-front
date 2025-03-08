<script lang="ts">
  import ArbitrageTable from "./ArbitrageTable.svelte";
  import type {MepRow} from "../lib/types.ts";
  let data: MepRow[] = [
    ["AL30", 1000, 1010],
    ["GD30", 1016, 1017],
    ["GD35", 1005, 1015],
    ["GD40", 1003, 1013],
  ];
  let ARS = 0;
  let USD = 0;
</script>

<h1>Bot Arbitraje</h1>
<div class="Caja">
  <h3><i>Caja</i></h3>
  <span>ARS = {ARS}</span>
  <span>USD = {USD}</span>
</div>
<ArbitrageTable {data} />

<style>
  .Caja span {
    display: block;
  }

  div{
    margin-top: 10px;
  }
</style>