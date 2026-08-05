import { useEffect, useState } from "react";
import CarForm from "../components/CarFrom";
import type { Car } from "../types/car";
import { deleteCar, getCars } from "../services/carServices";
import { Button, Modal, Popconfirm, Space, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
export default function Cars() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);

  const columns: ColumnsType<Car> = [
    {
      title: "Registration Number",
      dataIndex: "registrationNumber",
      key: "registrationNumber",
    },
    {
      title: "Brand",
      dataIndex: "brand",
      key: "brand",
    },
    {
      title: "Model",
      dataIndex: "model",
      key: "model",
    },
    {
      title: "Notes",
      dataIndex: "notes",
      key: "notes",
      render: (notes: string) => notes || "-",
    },
    {
      title: "Action",
      key: "action",
      render: (_, car) => (
        <Space>
          <Button onClick={() => handleEdit(car)}>Edit</Button>

          <Popconfirm
            title="Delete this car?"
            description="คุณต้องการลบรถคันนี้ใช่หรือไม่?"
            onConfirm={() => handleDelete(car._id)}
            okText="Delete"
            cancelText="Cancel"
          >
            <Button danger>Delete</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];
  const handleAdd = () => {
    setEditingCar(null);
    setShowForm(true);
  };

  const handleEdit = (car: Car) => {
    setEditingCar(car);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteCar(id);
      await fetchCars();
    } catch (error) {
      console.error(error);
      setError("ไม่สามารถลบข้อมูลรถได้");
    }
  };

  const fetchCars = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getCars();
      setCars(data);
    } catch (error) {
      console.error(error);
      setError("ไม่สามารถโหลดข้อมูลรถได้");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>Cars management</h1>
      <Button type="primary" onClick={handleAdd} style={{ margin: 8 }}>
        Add Car
      </Button>
      <Table
        rowKey="_id"
        columns={columns}
        dataSource={cars}
        loading={loading}
        locale={{
          emptyText: "No cars found",
        }}
        pagination={false}
      />
      <Modal
        title={editingCar ? "Edit Car" : "Add Car"}
        open={showForm}
        footer={null}
        destroyOnHidden
        onCancel={() => {
          setShowForm(false);
          setEditingCar(null);
        }}
      >
        <CarForm
          car={editingCar}
          onSuccess={async () => {
            setShowForm(false);
            setEditingCar(null);

            await fetchCars();
          }}
          onCancel={() => {
            setShowForm(false);
            setEditingCar(null);
          }}
        />
      </Modal>
    </div>
  );
}
