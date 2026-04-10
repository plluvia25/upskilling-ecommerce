export async function GET() {
    _req: Request;
    { params } : { params: Promise<{ id: string }>}
) {
    const { id } = await params;
    const product = await getProductById(id );

    if (!product) {
        return new Response.json({ message: 'Product not found' }, 
                                 { status: 404 });
    }
        