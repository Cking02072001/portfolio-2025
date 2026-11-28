<script lang="ts">
    // Das @ der Ueberschriftenschrift ist kaum sichtbar, daher in der Leseschrift
    import { email } from './contact';

    const [name, domain] = email.split('@');
</script>

{name}<span>@</span>{domain}

<style>
    span { font-family: var(--font-reading); font-weight: 500; }
</style>
