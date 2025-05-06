<script lang="ts">
  import ArbitrageTable from "./ArbitrageTable.svelte";
  import type {MepRow, Order} from "../lib/types.ts";
	import Caja from "./Caja.svelte";
	import OrdersTable from "./OrdersTable.svelte";
  import { onMount, onDestroy } from 'svelte';
  import {getUrl} from "../lib/load_url"
  let ordered_bid: MepRow[] = [];
  let ordered_ask: MepRow[] = [];
  let orders: Order[] = [];
  let ARS = 0;
  let USD = 0;
  // let websocket = new WebSocket("ws://localhost:8000")
  // websocket.onmessage = (event) => {
  //   console.log(event.data)
  // }

  let websocket: WebSocket | null = null;
  let messages: any[] = [];

  const url = getUrl()
  onMount(() => {
    websocket = new WebSocket(url); // Replace with your WebSocket server URL

    websocket.onopen = () => {
        console.log('WebSocket connection opened');
    };

    websocket.onmessage = (event) => {
        let new_ordered_bid: MepRow[] = []
        let new_ordered_ask: MepRow[] = []

        const data = JSON.parse(event.data)
        const raw_ordered_mep_bid = data.ordered_mep_bid
        const raw_ordered_mep_ask = data.ordered_mep_ask

        const len = raw_ordered_mep_ask.length

        for (let i = 0; i < len; i++){
          const ordered_bid_price = raw_ordered_mep_bid[i]
          const ordered_ask_price = raw_ordered_mep_ask[i]
          // console.log(ordered_bid_price)
          new_ordered_bid.push({
            ticker: ordered_bid_price.mep_key,
            ask: ordered_bid_price.ask,
            bid: ordered_bid_price.bid
          })
          new_ordered_ask.push({
            ticker: ordered_ask_price.mep_key,
            ask: ordered_ask_price.ask,
            bid: ordered_ask_price.bid
          })
        }

        ordered_bid = new_ordered_bid.reverse()
        ordered_ask = new_ordered_ask
    };

    websocket.onerror = (error) => {
        console.error('WebSocket error:', error);
    };

    websocket.onclose = () => {
        console.log('WebSocket connection closed');
    };
  })
  onDestroy(()=>{
    if (websocket == null){
      return
    }
    websocket.close()
  })
</script>

<h1 class="text-2xl text-center">Bot Arbitraje</h1>

<!-- <SocketTest/> -->
<Caja ars={ARS} usd={USD}/>
<ArbitrageTable ordered_ask={ordered_ask} ordered_bid={ordered_bid} />
<OrdersTable orders={orders}/>
