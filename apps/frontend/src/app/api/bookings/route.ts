import { getBookings } from '@/app/lib/booking';
import { isAdmin, unauthorized } from '@/app/lib/admin-auth';

// GET /api/bookings - returns all bookings. Admin only: it contains customer contact details.
export async function GET() {
  if (!(await isAdmin())) return unauthorized();
  try {
    const bookings = await getBookings();
    return new Response(JSON.stringify({ bookings }), { status: 200 });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message || 'Failed to fetch bookings' }), { status: 500 });
  }
}
