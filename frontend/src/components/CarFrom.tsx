import { FormEvent, useEffect, useState } from 'react';
import {
  createCar,
  updateCar,
} from '../services/carServices';
import type { Car, CreateCarDto } from '../types/car';

interface CarFormProps {
  car?: Car | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function CarForm({
  car,
  onSuccess,
  onCancel,
}: CarFormProps) {
  const [form, setForm] = useState<CreateCarDto>({
    registrationNumber: '',
    brand: '',
    model: '',
    notes: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isEdit = Boolean(car);

  useEffect(() => {
    if (car) {
      setForm({
        registrationNumber: car.registrationNumber,
        brand: car.brand,
        model: car.model,
        notes: car.notes ?? '',
      });
    } else {
      setForm({
        registrationNumber: '',
        brand: '',
        model: '',
        notes: '',
      });
    }
  }, [car]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError('');

      if (isEdit && car) {
        await updateCar(car._id, form);
      } else {
        await createCar(form);
      }

      onSuccess();
    } catch (error: any) {
      console.error(error);

      setError(
        error.response?.data?.message ||
          'ไม่สามารถบันทึกข้อมูลได้',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{isEdit ? 'Edit Car' : 'Add Car'}</h2>

      <div>
        <label>Registration Number</label>
        <input
          name="registrationNumber"
          value={form.registrationNumber}
          onChange={handleChange}
          required
          maxLength={20}
        />
      </div>

      <div>
        <label>Brand</label>
        <input
          name="brand"
          value={form.brand}
          onChange={handleChange}
          required
          maxLength={20}
        />
      </div>

      <div>
        <label>Model</label>
        <input
          name="model"
          value={form.model}
          onChange={handleChange}
          required
          maxLength={20}
        />
      </div>

      <div>
        <label>Notes</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          maxLength={500}
        />
      </div>

      {error && <p>{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? 'Saving...' : 'Save'}
      </button>

      <button
        type="button"
        onClick={onCancel}
        disabled={loading}
      >
        Cancel
      </button>
    </form>
  );
}