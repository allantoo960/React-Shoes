function BrandFilter() {
  return (
    <div className="brand-filter">
      <div class="controls">
    <form id="shoe-search" class="search-form">
      <input type="text" name="search" placeholder="Search for shoes..." />
      <button type="submit">Search</button>
    </form>

    <select id="style-filter">
      <option value="">All Styles</option>
      <option value="sneakers">Sneakers</option>
      <option value="running_sneakers">Running Sneakers</option>
      <option value="boots">Boots</option>
    </select>

    <select id="size-filter">
      <option value="">All Sizes</option>
      <option value="plus">Plus Size</option>
      <option value="tiny">Tiny Size</option>
    </select>
  </div>

    </div>
  );
}

export default BrandFilter;