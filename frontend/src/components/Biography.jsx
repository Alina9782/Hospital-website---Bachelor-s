import React from "react";

const Biography = ({imageUrl}) => {
  return (
    <>
      <div className="container biography">
        <div className="banner">
          <img src={imageUrl} alt="whoweare" />
        </div>
        <div className="banner">
          <p>Biography</p>
          <h3 style={{color:"#1C2040"}}>Who We Are</h3>
          <p style={{color:"#75cab8"}}>
          A hospital is a healthcare institution that provides a wide range of medical services, including diagnosis, treatment, 
          and rehabilitation for patients with various health conditions. 
          Hospitals are staffed by a team of healthcare professionals, including doctors, nurses, specialists, surgeons, and support staff, 
          all working together to deliver comprehensive care. Hospitals often include multiple departments, such as emergency care, surgery, 
          intensive care, radiology, maternity, pediatrics, and oncology. These facilities are equipped with advanced medical technology, 
          including diagnostic imaging machines (like X-rays, MRIs, and CT scanners), laboratories for testing, and operating rooms for 
          surgical procedures.
          </p>
          <p style={{color:"#1C2040", fontWeight: "bold"}}>We are all in 2025!</p>
          <p style={{color:"#75cab8"}}>
          In addition to treating acute illnesses and injuries, hospitals also offer long-term care, preventative services, rehabilitation 
          programs, and sometimes teaching and research programs affiliated with universities. The goal of a hospital is to promote the well-being 
          of individuals by providing timely and effective medical care, supporting patient recovery, and improving the overall health of 
          the community it serves. Hospitals may vary in size and specialization, ranging from small community hospitals to large, specialized 
          medical centers.
          </p>
        </div>
      </div>
    </>
  );
};

export default Biography;
