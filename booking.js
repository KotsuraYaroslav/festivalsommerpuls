const bookingForm = document.querySelector('#booking-form');

if (bookingForm) {
  const ticketInputs = bookingForm.querySelectorAll('input[name="ticket"]');
  const quantitySelect = bookingForm.querySelector('#ticket-quantity');
  const summaryTicket = document.querySelector('#summary-ticket');
  const summaryQuantity = document.querySelector('#summary-quantity');
  const summaryTotal = document.querySelector('#summary-total');
  const formatPrice = value => new Intl.NumberFormat('nb-NO').format(value);

  function updateOrder() {
    const ticket = bookingForm.querySelector('input[name="ticket"]:checked');
    const quantity = Number(quantitySelect.value);

    ticketInputs.forEach(input => {
      input.parentElement.classList.toggle('selected', input.checked);
    });
    summaryTicket.textContent = ticket.dataset.name;
    summaryQuantity.textContent = quantity === 1 ? '1 billett' : `${quantity} billetter`;
    summaryTotal.textContent = `${formatPrice(Number(ticket.dataset.price) * quantity)} kr`;
  }

  ticketInputs.forEach(input => input.addEventListener('change', updateOrder));
  quantitySelect.addEventListener('change', updateOrder);
  bookingForm.addEventListener('submit', event => event.preventDefault());
  updateOrder();
}
