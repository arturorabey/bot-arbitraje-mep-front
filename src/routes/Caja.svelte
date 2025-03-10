<script lang="ts">
  type Params = {ars: number; usd: number};
  let params: Params = $props();
</script>

<div class="flex items-centered justify-center">
  <div>
    <span>ARS = {params.ars}</span>
    <span>USD = {params.usd}</span>
  </div>
</div>