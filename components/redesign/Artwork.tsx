const paths: Record<string, string> = {
  arrow: "M3 12h18m-7-7 7 7-7 7",
  back: "M21 12H3m7-7-7 7 7 7",
  down: "M12 3v18m-7-7 7 7 7-7",
  external: "M5 19 19 5M6 5h13v13",
  menu: "M3 8h18M3 16h18",
  close: "M5 5l14 14M5 19 19 5",
  code: "M7 6 1 12l6 6m10-12 6 6-6 6M14 3l-4 18",
  mail: "M2 5h20v14H2z M2 6l10 8L22 6",
  file: "M5 2h9l5 5v15H5z M14 2v6h5M9 12h6m-6 4h4",
  print: "M6 9V3h12v6M6 18H2V9h20v9h-4M6 14h12v8H6z",
  check: "M4 12l5 5L20 6",
  copy: "M8 8h13v13H8z M16 5V3H3v13h2",
  location:
    "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  stack: "m12 2 10 5-10 5L2 7z M2 12l10 5 10-5M2 17l10 5 10-5",
  bag: "M4 7h16l1 15H3z M8 10V6a4 4 0 1 1 8 0v4",
  spark:
    "M10 4Q10 13 1 13Q10 13 10 22Q10 13 19 13Q10 13 10 4ZM19 1v7M15.5 4.5h7",
  phone: "M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2z M11 18h2",
  book: "M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15",
  chat: "M3 4h18v13H9l-6 4zM7 9h10m-10 4h6",
  play: "M7 4v16l13-8z",
};
export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
  } as const;
  if (name === "github")
    return (
      <svg {...props} fill="currentColor">
        <path d="M12 .8A11.4 11.4 0 0 0 8.4 23c.6.1.8-.2.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.1.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.7.4-1.2.8-1.5-2.7-.3-5.4-1.3-5.4-5.8 0-1.3.4-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0C17.4 4.6 18.4 5 18.4 5c.6 1.6.2 2.8.1 3.1.8.9 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1.1.8 2.2v3.1c0 .4.2.7.8.6A11.4 11.4 0 0 0 12 .8Z" />
      </svg>
    );
  if (name === "linkedin")
    return (
      <svg {...props} fill="currentColor">
        <path
          fillRule="evenodd"
          d="M3 1.5h18A1.5 1.5 0 0 1 22.5 3v18a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 21V3A1.5 1.5 0 0 1 3 1.5ZM5 9.5h3V19H5zm1.5-5a1.8 1.8 0 1 0 .01 3.6 1.8 1.8 0 0 0-.01-3.6ZM10 9.5V19h3v-5.2c0-2.7 3.5-2.8 3.5 0V19h3v-5.7c0-5.3-5-4.6-6.5-2.6V9.5z"
        />
      </svg>
    );
  return (
    <svg
      {...props}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

function Catalogue() {
  return (
    <div className="catalogue">
      <div className="window-bar">
        <i />
        <i />
        <i />
        <span>DD Teck Sellers</span>
      </div>
      <div className="window-body">
        <div className="side">
          <b>
            <Icon name="stack" /> DD Teck
          </b>
          <span>Overview</span>
          <strong>Catalogue</strong>
          <span>Orders</span>
          <span>Wallet</span>
        </div>
        <div className="products">
          <div className="app-title">
            Catalogue <small>+ Import CSV</small>
          </div>
          <div className="table-head">
            Product <span>Validation</span>
          </div>
          {["Amber glass bottle", "Clear glass bottle", "Dropper bottle"].map(
            (name) => (
              <div className="product" key={name}>
                <i />
                {name}
                <span>
                  <Icon name="check" /> Matched
                </span>
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
function Crm() {
  return (
    <div className="mock-phone">
      <div className="island" />
      <div className="phone-head">
        <Icon name="menu" />
        Optima CRM<span>MH</span>
      </div>
      <strong>My tasks</strong>
      <div className="calendar">
        {["M", "T", "W", "T", "F"].map((day, i) => (
          <span key={i}>
            {day}
            <b>{12 + i}</b>
          </span>
        ))}
      </div>
      {["Client follow-up", "Project review", "Team check-in"].map((t, i) => (
        <div className="task" key={t}>
          <Icon name={["phone", "file", "chat"][i]} />
          <div>
            {t}
            <small>{["10:30 AM", "1:00 PM", "3:30 PM"][i]}</small>
          </div>
        </div>
      ))}
    </div>
  );
}
function Invoice() {
  return (
    <div className="sheet">
      <b>
        <Icon name="book" /> EasyBooks
      </b>
      <strong>Invoice</strong>
      <div className="table-head">
        Description <span>Amount</span>
      </div>
      <i />
      <i />
      <i />
      <div className="table-head">
        Total <span>••••</span>
      </div>
      <span className="pdf-chip">
        <Icon name="check" /> PDF ready
      </span>
    </div>
  );
}
function Campaign() {
  return (
    <div className="envelope">
      <div className="letter">
        <Icon name="mail" />
        <strong>Campaigns</strong>
        <i />
        <i />
      </div>
      <div className="fold" />
      <div className="dispatch">
        <Icon name="check" /> Delivered
      </div>
    </div>
  );
}
function Mobile({ kind }: { kind: string }) {
  return (
    <div className="mobile-art">
      <div>
        <Icon
          name={
            kind === "maps" ? "location" : kind === "stream" ? "play" : "chat"
          }
        />
      </div>
      {kind === "maps" ? (
        <svg viewBox="0 0 280 140">
          <path
            d="M0 120q50-88 90-62t65-3 55 15 70-33"
            stroke="currentColor"
            strokeWidth="5"
            strokeDasharray="9 7"
            fill="none"
          />
        </svg>
      ) : kind === "stream" ? (
        <div className="wave">
          {[
            12, 28, 45, 63, 25, 40, 18, 50, 90, 65, 15, 34, 64, 26, 12, 30, 50,
            25, 8,
          ].map((height, i) => (
            <i key={i} style={{ height: height + "%" }} />
          ))}
        </div>
      ) : (
        <div className="bubbles">
          <span>● ● ●</span>
          <span>● ● ●</span>
        </div>
      )}
    </div>
  );
}
export function ProjectArtwork({ kind }: { kind: string }) {
  return (
    <div className={`art art-${kind}`} aria-hidden="true">
      <div className="art-object">
        {kind === "commerce" ? (
          <Catalogue />
        ) : kind === "crm" ? (
          <Crm />
        ) : kind === "invoice" ? (
          <Invoice />
        ) : kind === "email" ? (
          <Campaign />
        ) : (
          <Mobile kind={kind} />
        )}
      </div>
      <span className="art-note">Concept</span>
    </div>
  );
}
