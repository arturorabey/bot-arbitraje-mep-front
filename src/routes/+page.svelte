<script lang="ts">
  import ArbitrageTable from "./ArbitrageTable.svelte";
  import type {MepRow, Order} from "../lib/types.ts";
	import Caja from "./Caja.svelte";
	import OrdersTable from "./OrdersTable.svelte";
  let data: MepRow[] = [
  ];
  let orders: Order[] = [
  ];
  let ARS = 0;
  let USD = 0;
</script>

<h1 class="text-2xl text-center">Bot Arbitraje</h1>

<Caja ars={ARS} usd={USD}/>
<ArbitrageTable {data} />
<OrdersTable orders={orders}/>
