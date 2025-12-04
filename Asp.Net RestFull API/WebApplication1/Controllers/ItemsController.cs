using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using WebApplication1.Models;
using WebApplication1.Services;

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ItemsController : ControllerBase
    {
        private readonly ItemService? _service;
        public ItemsController(ItemService service)
        {
            this._service = service;
        }
        [HttpGet]
        public IActionResult GetAll() => Ok(_service?.GetAll());

        [HttpGet("{id}")]
        public IActionResult GetByID(int id)
        {
            var item = _service?.GetById(id);
            return item == null ? NotFound() : Ok(item);
        }

        [HttpPost]
        public IActionResult Create(Item item)
        {
            var create = _service.Add(item);
            return CreatedAtAction(nameof(GetByID), new {id= create.Id}, create);
        }


        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            return _service.Delete(id) ? NoContent() : NotFound();
        }
    }
}
