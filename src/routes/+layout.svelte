<script>
	import '../app.css'
	import favicon from '$lib/assets/exclamation.png'
  import { render } from 'svelte/server'

  // The 'data' prop contains your own data, defined in layout.js.
  // The 'children' prop is used by Svelte-kit to generate the code.
	let { data, children } = $props()
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<nav>
  <a href=".">{data.menuItems.home}</a>
  <a href="./first-page">{data.menuItems.firstPage}</a>
  <a href="./second-page">{data.menuItems.secondPage}</a>
  <a href="./about">{data.menuItems.about}</a>
</nav>

{@render children?.()}

<style>
  nav {
    padding: 1rem;
    box-shadow: -1px 1px 11px 4px #898989;
  }
  a {
    text-decoration: none;
    color: blue;
    margin-right: 1rem;
  }
</style>
