<template>
  <header class="header-wrap">
    <div class="top-row page-container">
      <router-link to="/" class="logo">Flower Art</router-link>

      <div class="search-box">
        <i class="pi pi-search" />
        <span>Search for Poola Jada, Garlands, Veni...</span>
      </div>

      <div class="actions">
        <a href="#" class="action">Track Order</a>
        <router-link to="/admin" class="action">Admin</router-link>
        <router-link to="/contact" class="action">Contact</router-link>
      </div>
    </div>

    <div class="menu-row">
      <div class="page-container menu-links">
        <a href="#fresh-flowers">Fresh Flowers</a>
        <a href="#flower-occasion">By Occasion</a>
        <a href="#flower-type">By Type</a>
        <a href="#best-sellers">Best Sellers</a>
        <a href="#order-form">Custom Order</a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header-wrap {
  position: sticky;
  top: 0;
  z-index: 40;
  background: #fff;
  border-bottom: 1px solid #ececec;
}

.top-row {
  display: grid;
  grid-template-columns: 160px 1fr auto;
  gap: 0.9rem;
  align-items: center;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
}

.logo {
  font-family: "Cormorant Garamond", serif;
  font-weight: 700;
  font-size: 1.75rem;
  color: #6c3d21;
}

.search-box {
  border: 1px solid #ddd;
  border-radius: 999px;
  padding: 0.55rem 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  color: #7f7f7f;
  font-size: 0.9rem;
}

.actions {
  display: flex;
  gap: 0.6rem;
  align-items: center;
}

.action {
  font-size: 0.84rem;
  color: #343434;
  border: 1px solid #e6e6e6;
  border-radius: 999px;
  padding: 0.34rem 0.66rem;
}

.menu-row {
  border-top: 1px solid #f1f1f1;
  background: #fff;
}

.menu-links {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding-top: 0.6rem;
  padding-bottom: 0.6rem;
}

.menu-links a {
  white-space: nowrap;
  font-size: 0.88rem;
  color: #474747;
}

@media (max-width: 900px) {
  .top-row {
    grid-template-columns: 1fr;
  }

  .actions {
    flex-wrap: wrap;
  }
}
</style>