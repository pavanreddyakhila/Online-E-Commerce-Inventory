using ECommerce.API.Data;
using Microsoft.AspNetCore.Mvc;

namespace ECommerce.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class InventoryController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        public InventoryController(ApplicationDbContext context) => _context = context;

        [HttpGet("summary")]
        public IActionResult GetSummary()
        {
            var summary = new
            {
                TotalProducts = _context.Products.Count(),
                TotalOrders = _context.Orders.Count(),
                TotalUsers = _context.Users.Count()
            };
            return Ok(summary);
        }
    }
}
