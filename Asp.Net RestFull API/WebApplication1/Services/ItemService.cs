using WebApplication1.Models;

namespace WebApplication1.Services
{
    public class ItemService
    {
        private readonly List<Item> _Items = new();
        private int _NextID = 1;
        public ItemService()
        {
            _Items.Add(new Item { Id = _NextID++, Name = "Mohammad Abu-Hadhoud" });
            _Items.Add(new Item { Id = _NextID++, Name = "Programming Advices" });
            _Items.Add(new Item { Id = _NextID++, Name = "ManagementDose" });
        }
        public IEnumerable<Item> GetAll() => _Items;
        public Item? GetById(int id) => _Items.FirstOrDefault(i => i.Id == id);
        public Item Add(Item item)
        {
            item.Id = _NextID++;
            _Items.Add(item);
            return item;
        }
        public bool Delete(int id)
        {
            var item = GetById(id);
            if (item == null)
                return false;
            _Items.Remove(item);
            return true;
        }
    }
}
