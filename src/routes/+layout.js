export function load() 
{
    /* 
        This page returns the Json menu data used in +layout.svelte.
        
        A +page.svelte file can have a sibling +layout.js file that exports a load function, the return value of which 
        is available to the page via the data prop.
    */
	return {
		menuItems: 
        {
            home: 'Home',
            firstPage: 'First Page',
            secondPage: 'Second Page',
            about: 'About'
		}
	};
}