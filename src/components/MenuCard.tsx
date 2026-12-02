import type { MenuItem } from '../types';

interface MenuCardProps {
  item: MenuItem;
}

function MenuCard({ item }: MenuCardProps) {
  return (
    <article className="dish">
      <h3>
        {item.name}
        {item.spicy && <span className="spicy" title="Spicy">🌶️</span>}
        <span className="price">${item.price}</span>
      </h3>
      <p className="dish-category">{item.category}</p>
      <p>{item.description}</p>
    </article>
  );
}

export default MenuCard;
