import { Layout, Typography } from 'antd';

const { Header, Content } = Layout;

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({
  children,
}: AppLayoutProps) {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Typography.Title
          level={4}
          style={{
            color: '#fff',
            margin: 0,
          }}
        >
          Car Management
        </Typography.Title>
      </Header>

      <Content>{children}</Content>
    </Layout>
  );
}