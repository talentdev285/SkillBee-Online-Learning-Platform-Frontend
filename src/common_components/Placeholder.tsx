type PlaceholderProps = {
  pageName: string;
};

const Placeholder = ({ pageName }: PlaceholderProps) => (
  <div style={{ padding: "50px", textAlign: "center", fontSize: "2rem" }}>
    This is the {pageName} page. <br />
    <small>(Component not yet created)</small>
  </div>
);

export default Placeholder;
