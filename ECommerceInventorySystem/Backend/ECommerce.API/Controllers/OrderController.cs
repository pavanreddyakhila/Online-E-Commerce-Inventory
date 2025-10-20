using Microsoft.AspNetCore.Mvc;
using ECommerce.API.Services;
using ECommerce.API.Models;

namespace ECommerce.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderController : ControllerBase
    {
        private readonly OrderService _orderService;

        public OrderController(OrderService orderService)
        {
            _orderService = orderService;
        }

        [HttpGet]
        public IActionResult GetOrders()
        {
            var orders = _orderService.GetOrders();
            return Ok(orders);
        }

        [HttpGet("{id}")]
        public IActionResult GetOrder(int id)
        {
            var order = _orderService.GetOrderById(id);
            if (order == null) return NotFound();

            // Optionally, only return products for the frontend
            var products = order.OrderItems.Select(oi => new
            {
                oi.ProductId,
                oi.Product?.Name,
                oi.Product?.Price,
                oi.Quantity
            }).ToList();

            return Ok(new
            {
                order.Id,
                order.OrderDate,
                Products = products
            });
        }

        [HttpPost]
        public IActionResult CreateOrder([FromBody] Order order)
        {
            _orderService.CreateOrder(order);
            return Ok(order);
        }
    }
}
