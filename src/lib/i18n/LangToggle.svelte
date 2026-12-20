<script>
  import { t, toggleLang } from "./index.js";
</script>

<button class="lang-toggle" on:click={toggleLang} aria-label="Switch language">
  {$t("toggle")}
</button>

<style>
  .lang-toggle {
    padding: 0.4em 0.9em;
    border-radius: 999px;
    border: 1px solid currentColor;
    background: transparent;
    color: inherit;
    font-weight: 600;
    cursor: pointer;
  }
</style>
