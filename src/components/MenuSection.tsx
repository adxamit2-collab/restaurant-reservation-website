import { useMemo, useState } from 'react';
import { menuItems } from '../data/menu';
import type { MenuItem } from '../types';
import MenuCard from './MenuCard';

type CategoryFilter = MenuItem['category'] | 'All';

const categories: CategoryFilter[] = ['All', 'Main', 'Grill', 'Vegetarian', 'Dessert'];

function MenuSection() {
  const [category, setCategory] = useState<CategoryFilter>('All');

  const visibleItems = useMemo(
    () =>
      category === 'All'
        ? menuItems
        : menuItems.filter((item) => item.category === category),
    [category],
  );

  return (
    <section id="menu">
      <h2>Chef's Specials</h2>
      <p className="sub">Made fresh every day with locally sourced ingredients</p>
      <div className="menu-filters">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={c === category ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="menu-grid">
        {visibleItems.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

export default MenuSection;
