export function MegaMenu() {
  return (
    <div className="rounded-[1.8rem] border border-stone-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">Mega Menu</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-sm font-semibold text-stone-900">Категории</p>
          <ul className="mt-3 space-y-2 text-sm text-stone-600">
            <li>Пальто</li>
            <li>Костюмы</li>
            <li>Деним</li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-stone-900">Бренды</p>
          <ul className="mt-3 space-y-2 text-sm text-stone-600">
            <li>AURA</li>
            <li>MARCEL</li>
            <li>NOVA</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
