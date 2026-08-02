export function Search() {
  return (
    <div className="rounded-[1.8rem] border border-stone-200 bg-white p-4 shadow-sm">
      <input
        type="search"
        placeholder="Искать коллекцию"
        className="w-full rounded-full border border-stone-200 bg-stone-50 px-5 py-3 text-sm text-stone-900 outline-none focus:border-stone-900"
      />
    </div>
  );
}
