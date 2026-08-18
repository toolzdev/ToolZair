'use client';

import { useState, FormEvent } from 'react';
import Image from 'next/image';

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
  const [isLoading, setIsLoading] = useState(false);

  // ฟังก์ชันยิงข้อมูลเข้า LINE ผ่าน API Route (/api/line)
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch('/api/line', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setIsSubmitted(true);
      } else {
        alert('เกิดข้อผิดพลาดในการส่งข้อมูล กรุณาลองใหม่อีกครั้ง');
      }
    } catch (err) {
      console.error(err);
      alert('ไม่สามารถเชื่อมต่อระบบได้');
    } finally {
      setIsLoading(false);
    }
  };

  // หน้าแสดงเมื่อส่งข้อมูลสำเร็จ
  if (isSubmitted) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0a2540 0%, #0f172a 50%, #0284c7 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        <main style={{
          width: '100%',
          maxWidth: '500px',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(16px)',
          borderRadius: '24px',
          padding: '2.5rem 2rem',
          textAlign: 'center',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          {/* ขยาย Logo หน้า Success */}
          <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
            <Image 
              src="/logo.png" 
              alt="Toolz Air Service Logo" 
              width={300} 
              height={110} 
              style={{ width: '50%', maxWidth: '280px', height: 'auto', objectFit: 'contain' }}
              priority
            />
          </div>

          <div style={{
            width: '60px',
            height: '60px',
            backgroundColor: '#dcfce7',
            color: '#16a34a',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.75rem',
            margin: '0 auto 1.25rem auto'
          }}>✓</div>

          <h1 style={{ color: '#0f172a', fontSize: '1.6rem', fontWeight: '700', marginTop: 0, marginBottom: '0.5rem' }}>
            ส่งข้อมูลการจองเรียบร้อย!
          </h1>
          <p style={{ color: '#475569', lineHeight: '1.6', marginBottom: '2rem' }}>
            เจ้าหน้าที่จะทำการติดต่อกลับเพื่อยืนยันคิวงานภายใน 24 ชั่วโมง
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            style={{
              width: '100%',
              padding: '0.875rem 1.5rem',
              backgroundColor: '#f97316',
              color: '#fff',
              fontSize: '1rem',
              fontWeight: '600',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(249, 115, 22, 0.3)',
              transition: 'all 0.2s'
            }}
          >
            จองบริการเพิ่ม
          </button>
        </main>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(circle at top left, #38bdf8 0%, #0369a1 40%, #0a2540 100%)',
      padding: '2.5rem 1rem',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      boxSizing: 'border-box'
    }}>
      <main style={{
        maxWidth: '720px',
        margin: '0 auto',
        backgroundColor: 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(20px)',
        borderRadius: '24px',
        padding: '2.5rem 2rem',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        color: '#1e293b'
      }}>
        <header style={{ textTransform: 'capitalize', marginBottom: '2rem', textAlign: 'center' }}>
          {/* ขยาย Logo Header */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.75rem' }}>
            <Image 
              src="/logo.png" 
              alt="Toolz Air Service Logo" 
              width={400} 
              height={140} 
              style={{ width: '100%', maxWidth: '360px', height: 'auto', objectFit: 'contain' }}
              priority
            />
          </div>
          <p style={{ color: '#64748b', margin: 0, fontSize: '1rem', fontWeight: '500' }}>
            ระบบจองคิวบริการล้างและติดตั้งเครื่องปรับอากาศออนไลน์
          </p>
        </header>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          
          {/* Step 1: เลือกบริการ */}
          <section style={{
            backgroundColor: '#f8fafc',
            padding: '1.5rem',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
          }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: '700', marginTop: 0, marginBottom: '1rem', color: '#0369a1' }}>
              1. เลือกประเภทบริการ
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
              {[
                { id: 'clean', title: 'ล้างแอร์', price: 'เริ่มต้น 500.-' },
                { id: 'install', title: 'ติดตั้งแอร์', price: 'เริ่มต้น 1,500.-' },
                { id: 'repair', title: 'ซ่อมแซม / ตรวจเช็ก', price: 'ประเมินหน้างาน' },
              ].map((item) => {
                const isSelected = formData.service === item.id;
                return (
                  <label 
                    key={item.id}
                    style={{
                      padding: '1.25rem 1rem',
                      borderRadius: '12px',
                      border: isSelected ? '2px solid #0284c7' : '1px solid #cbd5e1',
                      backgroundColor: isSelected ? '#f0f9ff' : '#ffffff',
                      boxShadow: isSelected ? '0 4px 12px rgba(2, 132, 199, 0.15)' : 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.35rem',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <input 
                      type="radio" 
                      name="service" 
                      value={item.id} 
                      checked={isSelected}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value as ServiceType })}
                      style={{ display: 'none' }}
                    />
                    <strong style={{ color: isSelected ? '#0369a1' : '#1e293b', fontSize: '1.05rem' }}>{item.title}</strong>
                    <span style={{ fontSize: '0.875rem', color: isSelected ? '#0284c7' : '#64748b' }}>{item.price}</span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Step 2: รายละเอียดเครื่องปรับอากาศ */}
          <section style={{
            backgroundColor: '#f8fafc',
            padding: '1.5rem',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
          }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: '700', marginTop: 0, marginBottom: '1rem', color: '#0369a1' }}>
              2. รายละเอียดแอร์
            </h2>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 200px' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#334155' }}>
                  จำนวน (เครื่อง):
                </label>
                <input 
                  type="number" 
                  min="1" 
                  max="10"
                  value={formData.airCount}
                  onChange={(e) => setFormData({ ...formData, airCount: parseInt(e.target.value) || 1 })}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#fff',
                    boxSizing: 'border-box',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                  required
                />
              </div>
              <div style={{ flex: '1 1 200px' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#334155' }}>
                  ขนาด BTU (โดยประมาณ):
                </label>
                <select 
                  value={formData.btu}
                  onChange={(e) => setFormData({ ...formData, btu: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#fff',
                    boxSizing: 'border-box',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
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
          <section style={{
            backgroundColor: '#f8fafc',
            padding: '1.5rem',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
          }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: '700', marginTop: 0, marginBottom: '1rem', color: '#0369a1' }}>
              3. วันและเวลาที่รับบริการ
            </h2>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 200px' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#334155' }}>
                  วันที่:
                </label>
                <input 
                  type="date" 
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#fff',
                    boxSizing: 'border-box',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                  required
                />
              </div>
              <div style={{ flex: '1 1 200px' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#334155' }}>
                  ช่วงเวลา:
                </label>
                <select 
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#fff',
                    boxSizing: 'border-box',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                >
                  <option value="09:00">09:00 - 12:00 น. (ช่วงเช้า)</option>
                  <option value="13:00">13:00 - 15:00 น. (ช่วงบ่าย)</option>
                  <option value="15:00">15:00 - 17:00 น. (ช่วงเย็น)</option>
                </select>
              </div>
            </div>
          </section>

          {/* Step 4: ข้อมูลผู้ติดต่อ */}
          <section style={{
            backgroundColor: '#f8fafc',
            padding: '1.5rem',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
          }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: '700', marginTop: 0, marginBottom: '1rem', color: '#0369a1' }}>
              4. ข้อมูลการติดต่อและสถานที่
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#334155' }}>
                  ชื่อ-นามสกุล:
                </label>
                <input 
                  type="text" 
                  placeholder="สมชาย ใจดี"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#fff',
                    boxSizing: 'border-box',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#334155' }}>
                  เบอร์โทรศัพท์:
                </label>
                <input 
                  type="tel" 
                  placeholder="08X-XXX-XXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#fff',
                    boxSizing: 'border-box',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#334155' }}>
                  ที่อยู่ให้บริการ:
                </label>
                <textarea 
                  rows={3}
                  placeholder="บ้านเลขที่, ถนน, แขวง/ตำบล, เขต/อำเภอ..."
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#fff',
                    boxSizing: 'border-box',
                    fontSize: '0.95rem',
                    outline: 'none',
                    resize: 'vertical'
                  }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem', color: '#334155' }}>
                  หมายเหตุเพิ่มเติม (ถ้ามี):
                </label>
                <input 
                  type="text" 
                  placeholder="เช่น แอร์มีอาการน้ำหยด, คอนโดชั้น 4 ไม่มีลิฟต์"
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#fff',
                    boxSizing: 'border-box',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                />
              </div>
            </div>
          </section>

          {/* ปุ่มยืนยัน */}
          <button 
            type="submit"
            disabled={isLoading}
            style={{
              padding: '1rem',
              backgroundColor: isLoading ? '#cbd5e1' : '#f97316',
              color: '#fff',
              fontSize: '1.1rem',
              fontWeight: '700',
              border: 'none',
              borderRadius: '12px',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              boxShadow: isLoading ? 'none' : '0 10px 20px -5px rgba(249, 115, 22, 0.4)',
              transition: 'all 0.2s ease',
              marginTop: '0.5rem'
            }}
          >
            {isLoading ? 'กำลังส่งข้อมูล...' : 'ยืนยันการจองบริการ'}
          </button>

        </form>
      </main>
    </div>
  );
}