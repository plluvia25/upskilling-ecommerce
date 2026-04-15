import { ProductList } from "@/modules/catalog/ui/ProductList";
import { Layout } from "@/shared/ui/Layout";
import { Container, Typography } from "@mui/material"

export default function Home() {
  return (
    <>

      <Layout>
        <ProductList />
      </Layout>

    </>
  );
}