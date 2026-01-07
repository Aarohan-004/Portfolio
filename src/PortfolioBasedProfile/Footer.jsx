export const Footer = () => {
  return (
    <>
      <footer className="bg-dark text-white mt-5">
        <div className="d-flex justify-content-center gap-3 mb-3">
          <a href="https://github.com" className="text-white fs-4">
            <i className="bi bi-github"></i>
          </a>
          <a href="https://linkedin.com" className="text-white fs-4">
            <i className="bi bi-linkedin"></i>
          </a>
          <a href="mailto:shakyaaarohan@gmail.com" className="text-white fs-4">
            <i className="bi bi-envelope"></i>
          </a>
        </div>
        <div className="d-flex justify-content-between fs-5">
          <div>
            <p className="mb-1">Aarohan Shakya</p>
          </div>
          <div>
            <p className="mb-1 ">All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};
