const css = `
.sk-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 50px; width: 100%; }
.sk-card { border: 1px solid #2c221b; border-radius: 20px; overflow: hidden; background: #1a120d; }
.sk { display: block; border-radius: 8px; background: linear-gradient(100deg, #281d16 30%, #3d2f22 50%, #281d16 70%); background-size: 200% 100%; animation: sk-shine 1.4s linear infinite; }
.sk-img { aspect-ratio: 43 / 30; border-radius: 0; }
.sk-body { padding: 35px; }
.sk-row { display: flex; justify-content: space-between; gap: 16px; }
.sk-title { height: 24px; width: 65%; }
.sk-price { height: 24px; width: 18%; }
.sk-line { height: 14px; margin-top: 16px; }
.sk-foot { border-top: 1px solid #2c221b; margin-top: 48px; padding-top: 28px; }
.sk-tag { height: 14px; width: 45%; }
.sk-like { height: 14px; width: 30px; }
@keyframes sk-shine { from { background-position: 200% 0; } to { background-position: 0 0; } }
@media (max-width: 1024px) { .sk-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; } }
@media (max-width: 640px) { .sk-grid { grid-template-columns: 1fr; } .sk-body { padding: 24px; } }
@media (prefers-reduced-motion: reduce) { .sk { animation: none; } }
`;

export default function MenuSkeleton({ count = 9 }) {
  return (
    <div className="sk-grid" role="status" aria-label="Loading menu">
      <style>{css}</style>
      {Array.from({ length: count }, (_, i) => (
        <div className="sk-card" key={i} aria-hidden="true">
          <span className="sk sk-img" />
          <div className="sk-body">
            <div className="sk-row">
              <span className="sk sk-title" />
              <span className="sk sk-price" />
            </div>
            <span className="sk sk-line" />
            <span className="sk sk-line" style={{ width: "60%" }} />
            <div className="sk-row sk-foot">
              <span className="sk sk-tag" />
              <span className="sk sk-like" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
