'use client';
import { useRef } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export default function TicketCard({ ticket }: { ticket: any }) {
  const ticketRef = useRef<HTMLDivElement>(null);

  const downloadTicket = async () => {
    if (!ticketRef.current) return;
    const canvas = await html2canvas(ticketRef.current, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('l', 'mm', [150, 70]);
    pdf.addImage(imgData, 'PNG', 0, 0, 150, 70);
    pdf.save(`Ticket-${ticket.ticket_code}.pdf`);
  };

  return (
    <div className="space-y-4">
      <div 
        ref={ticketRef} 
        className="w-[600px] h-[280px] border-4 border-black p-6 bg-white flex justify-between items-center relative overflow-hidden"
      >
        <div className="space-y-2">
          <h3 className="font-black text-xl uppercase tracking-tighter">{ticket.orderDetail.category.concert.nama_konser}</h3>
          <p className="text-xs uppercase font-bold">{ticket.orderDetail.category.nama_kategori} | {new Date(ticket.orderDetail.category.concert.tanggal).toLocaleDateString()}</p>
          <p className="font-mono font-bold">{ticket.ticket_code}</p>
        </div>
        <img src={ticket.qr_code} alt="QR" className="w-32 h-32" />
        <div className="absolute top-0 right-0 bottom-0 w-8 border-l-4 border-dashed border-black"></div>
      </div>
      <button onClick={downloadTicket} className="w-full btn btn-primary text-xs uppercase py-2">Unduh PDF</button>
    </div>
  );
}
