import { useEffect, useState } from "react";
import { getCars } from "../services/carServices";
import CarForm from "../components/CarFrom";
import type { Car } from "../types/car";

export default function Cars() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  const [showForm, setShowForm] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      <h1>Cars</h1>
      <button
        onClick={() => {
          setEditingCar(null);
          setShowForm(true);
        }}
      >
        Add Car
      </button>
      {cars.length === 0 ? (
        <p>No cars found.</p>
      ) : (
        <div>
          {cars.map((car) => (
            <div key={car._id}>
              <p>ทะเบียน: {car.registrationNumber}</p>
              <p>ยี่ห้อ: {car.brand}</p>
              <p>รุ่น: {car.model}</p>
              <p>หมายเหตุ: {car.notes || "-"}</p>
              <hr />
              <button
                onClick={() => {
                  setEditingCar(car);
                  setShowForm(true);
                }}
              >
                Edit
              </button>
            </div>
          ))}
        </div>
      )}
      {showForm && (
        <CarForm
          car={editingCar}
          onSuccess={() => {
            setShowForm(false);
            setEditingCar(null);
            fetchCars();
          }}
          onCancel={() => {
            setShowForm(false);
            setEditingCar(null);
          }}
        />
      )}
    </div>
  );
}
