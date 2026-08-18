'use client';

import { useState } from 'react';

// ประเภทของบริการ
type ServiceType = 'clean' | 'install' | 'repair';

interface FormData {
  service: ServiceType;
  airCount: number;
  btu: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  address: string;
  note: string;
}

export default function BookingPage() {
  const [formData, setFormData] = useState<FormData>({
    service: 'clean',
    airCount: 1,
    btu: '9000-12000',
    date: '',
    time: '09:00',
    name: '',
    phone: '',
    address: '',
    note: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // เพิ่ม Logic ส่งข้อมูลเข้า API หรือ Database ที่นี่
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <main style={{ maxWidth: '600px', margin: '3rem auto', padding: '2rem', fontFamily: 'sans-serif', textAlign: 'center' }}>
        <div style={{ backgroundColor: '#e6fffa', border: '1px solid #319795', padding: '2rem', borderRadius: '8px' }}>
          <h1 style={{ color: '#234e52', marginTop: 0 }}>ส่งข้อมูลการจองเรียบร้อย!</h1>
          <p style={{ color: '#2c7a7b' }}>เจ้าหน้าที่จะทำการติดต่อกลับเพื่อยืนยันคิวงานภายใน 24 ชั่วโมง</p>
          <button 
            onClick={() => setIsSubmitted(false)}
            style={{ marginTop: '1rem', padding: '0.5rem 1rem', backgroundColor: '#319795', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            จองบริการเพิ่ม
          </button>
        </div>
      </main>
    );
  }

  return (
    <main style={{ maxWidth: '700px', margin: '2rem auto', padding: '0 1rem', fontFamily: 'sans-serif', color: '#333' }}>
      <header style={{ textTransform: 'capitalize', marginBottom: '2rem' }}>
        <h1 style={{ color: '#0066cc', marginBottom: '0.5rem' }}>ToolZair Service</h1>
        <p style={{ color: '#666', margin: 0 }}>ระบบจองคิวบริการล้างและติดตั้งเครื่องปรับอากาศออนไลน์</p>
      </header>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Step 1: เลือกบริการ */}
        <section style={{ backgroundColor: '#f9f9f9', padding: '1.5rem', borderRadius: '8px', border: '1px solid #eee' }}>
          <h2 style={{ fontSize: '1.2rem', marginTop: 0, color: '#0066cc' }}>1. เลือกประเภทบริการ</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            {[
              { id: 'clean', title: 'ล้างแอร์', price: 'เริ่มต้น 500.-' },
              { id: 'install', title: 'ติดตั้งแอร์', price: 'เริ่มต้น 1,500.-' },
              { id: 'repair', title: 'ซ่อมแซม / ตรวจเช็ก', price: 'ประเมินหน้างาน' },
            ].map((item) => (
              <label 
                key={item.id}
                style={{
                  padding: '1rem',
                  borderRadius: '6px',
                  border: formData.service === item.id ? '2px solid #0066cc' : '1px solid #ccc',
                  backgroundColor: formData.service === item.id ? '#e6f0fa' : '#fff',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.25rem'
                }}
              >
                <input 
                  type="radio" 
                  name="service" 
                  value={item.id} 
                  checked={formData.service === item.id}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value as ServiceType })}
                  style={{ display: 'none' }}
                />
                <strong>{item.title}</strong>
                <span style={{ fontSize: '0.85rem', color: '#666' }}>{item.price}</span>
              </label>
            ))}
          </div>
        </section>

        {/* Step 2: รายละเอียดเครื่องปรับอากาศ */}
        <section style={{ backgroundColor: '#f9f9f9', padding: '1.5rem', borderRadius: '8px', border: '1px solid #eee' }}>
          <h2 style={{ fontSize: '1.2rem', marginTop: 0, color: '#0066cc' }}>2. รายละเอียดแอร์</h2>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 200px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>จำนวน (เครื่อง):</label>
              <input 
                type="number" 
                min="1" 
                max="10"
                value={formData.airCount}
                onChange={(e) => setFormData({ ...formData, airCount: parseInt(e.target.value) || 1 })}
                style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
                required
              />
            </div>
            <div style={{ flex: '1 1 200px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>ขนาด BTU (โดยประมาณ):</label>
              <select 
                value={formData.btu}
                onChange={(e) => setFormData({ ...formData, btu: e.target.value })}
                style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
              >
                <option value="9000-12000">9,000 - 12,000 BTU</option>
                <option value="15000-18000">15,000 - 18,000 BTU</option>
                <option value="24000+">24,000 BTU ขึ้นไป</option>
                <option value="unknown">ไม่ทราบขนาด</option>
              </select>
            </div>
          </div>
        </section>

        {/* Step 3: วันและเวลาที่สะดวก */}
        <section style={{ backgroundColor: '#f9f9f9', padding: '1.5rem', borderRadius: '8px', border: '1px solid #eee' }}>
          <h2 style={{ fontSize: '1.2rem', marginTop: 0, color: '#0066cc' }}>3. วันและเวลาที่รับบริการ</h2>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 200px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>วันที่:</label>
              <input 
                type="date" 
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
                required
              />
            </div>
            <div style={{ flex: '1 1 200px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>ช่วงเวลา:</label>
              <select 
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
              >
                <option value="09:00">09:00 - 12:00 น. (ช่วงเช้า)</option>
                <option value="13:00">13:00 - 15:00 น. (ช่วงบ่าย)</option>
                <option value="15:00">15:00 - 17:00 น. (ช่วงเย็น)</option>
              </select>
            </div>
          </div>
        </section>

        {/* Step 4: ข้อมูลผู้ติดต่อ */}
        <section style={{ backgroundColor: '#f9f9f9', padding: '1.5rem', borderRadius: '8px', border: '1px solid #eee' }}>
          <h2 style={{ fontSize: '1.2rem', marginTop: 0, color: '#0066cc' }}>4. ข้อมูลการติดต่อและสถานที่</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>ชื่อ-นามสกุล:</label>
              <input 
                type="text" 
                placeholder="สมชาย ใจดี"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
                required
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>เบอร์โทรศัพท์:</label>
              <input 
                type="tel" 
                placeholder="08X-XXX-XXXX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
                required
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>ที่อยู่ให้บริการ:</label>
              <textarea 
                rows={3}
                placeholder="บ้านเลขที่, ถนน, แขวง/ตำบล, เขต/อำเภอ..."
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
                required
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>หมายเหตุเพิ่มเติม (ถ้ามี):</label>
              <input 
                type="text" 
                placeholder="เช่น แอร์มีอาการน้ำหยด, คอนโดชั้น 4 ไม่มีลิฟต์"
                value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
              />
            </div>
          </div>
        </section>

        {/* ปุ่มยืนยัน */}
        <button 
          type="submit"
          style={{
            padding: '1rem',
            backgroundColor: '#0066cc',
            color: '#fff',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
        >
          ยืนยันการจองบริการ
        </button>

      </form>
    </main>
  );
}