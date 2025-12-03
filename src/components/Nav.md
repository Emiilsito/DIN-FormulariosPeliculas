# Nav component

Short description
A reusable navigation bar component for your app. Replace the placeholders below with the actual props and behavior from your `Nav.jsx`.

## Import
```jsx
import Nav from './Nav';
```

## Purpose
- Render a list of navigation links or menu items.
- Expose handlers for item selection/navigation.
- Provide styling hooks and accessibility attributes.

## Example usage
```jsx
const items = [
    { key: 'home', label: 'Home', href: '/' },
    { key: 'about', label: 'About', href: '/about' },
    { key: 'contact', label: 'Contact', href: '/contact' },
];

<Nav
    items={items}
    activeKey="home"
    onNavigate={(key, item) => console.log('navigate to', key, item)}
    className="app-nav"
    ariaLabel="Main navigation"
/>
```

## Common props (fill from Nav.jsx)
- items: Array<{ key, label, href, icon?, disabled? }>
- activeKey: string — currently active item key
- onNavigate: function(key, item) — called when user activates an item
- logo: node|string — optional logo element or image URL
- className: string — additional CSS class
- style: object — inline styles
- ariaLabel: string — accessible label for the nav
- vertical / horizontal / collapsed: booleans — layout flags (if applicable)

> Replace the above list with the actual prop names, types and defaults from `Nav.jsx`.

## Accessibility
- Ensure the nav uses semantic elements (<nav>, <ul>, <li>, <a/button>).
- Provide an `aria-label` or `aria-labelledby`.
- Manage focus and keyboard interactions (Left/Right or Up/Down, Enter to activate).
- Mark the active item with `aria-current="page"` when appropriate.

## Styling
- Prefer CSS classes over inline styles for theming.
- Document key class names used by the component (e.g. `.nav`, `.nav-item`, `.nav-link`, `.nav-active`).
- If using CSS modules or styled-components, show examples of overriding styles.

## Testing
- Unit test selection logic and callback invocation.
- Accessibility tests: ensure landmarks, roles, and keyboard navigation work.
- Snapshot tests for rendering with different prop combinations.

## To generate exact documentation
Paste the contents of `Nav.jsx` here (or provide a link). The MD can then be generated with:
- exact props and types
- default values
- concrete examples and screenshots/snippets
