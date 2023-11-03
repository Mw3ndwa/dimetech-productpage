const Metadata = ({ metadata, rtl }) => {
  return (
    <div className='d-flex small align-items-center justify-content-between mb-70 fs-12px'>
      <div className='l_side d-flex align-items-center'>
        <a href='#' className='me-3 me-lg-5'>
          <span className='icon-20 rounded-circle d-inline-flex justify-content-center align-items-center text-uppercase bg-main p-1 me-2 text-white'>
            {metadata.imgLetter}
          </span>
          <span className=''>
            {rtl ? 'بواسطة' : 'By'} {metadata.name}
          </span>
        </a>
      </div>
      <div className='r-side mt-1'>
        <a href='#'>
          <i className='bi bi-info-circle me-1'></i>
          <span>{rtl ? 'تبليغ' : 'Report'}</span>
        </a>
      </div>
    </div>
  );
};

export default Metadata;
