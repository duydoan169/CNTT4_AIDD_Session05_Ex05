import {useEffect, useState} from 'react';

export default function Rooms({onBookRoom}) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    fetch('/api/rooms', {signal: controller.signal})
      .then(async (response) => {
        if (!response.ok) {
          const result = await response.json().catch(() => ({}));
          throw new Error(result.error || 'Không tải được danh sách phòng họp');
        }
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error('Dữ liệu phòng họp không hợp lệ');
        }
        setRooms(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        const message =
          err instanceof TypeError
            ? 'Không tải được danh sách phòng họp. Vui lòng thử lại.'
            : err.message || 'Không tải được danh sách phòng họp';
        setError(message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [reloadCount]);

  return (
    <section aria-label="Danh sách phòng họp">
      <p className="rooms-subtitle">Chọn phòng họp phù hợp và đặt lịch nhanh chóng</p>

      {loading && (
        <p className="status-text" role="status">
          Đang tải danh sách phòng họp...
        </p>
      )}

      {!loading && error && (
        <div className="empty-state" role="alert">
          <p className="error-text">{error}</p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setReloadCount((count) => count + 1)}
          >
            Thử lại
          </button>
        </div>
      )}

      {!loading && !error && rooms.length === 0 && (
        <div className="empty-state">
          <p>Chưa có phòng họp nào.</p>
        </div>
      )}

      {!loading && !error && rooms.length > 0 && (
        <div className="room-grid">
          {rooms.map((room) => (
            <article key={room.id} className="room-card">
              <div className="room-card-info">
                <h2 className="room-name">{room.name}</h2>
                <p className="room-capacity">
                  <svg
                    className="room-capacity-icon"
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  <span>Sức chứa: {room.capacity} người</span>
                </p>
              </div>
              <button
                type="button"
                className="btn-primary room-book-btn"
                onClick={() => onBookRoom?.(room.id)}
              >
                Đặt phòng này
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
