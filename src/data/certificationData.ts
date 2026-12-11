const CERTIFICATION_IMAGES: Record<string, string[]> = {
    "cyber-security": [
        "/certification/cyber security/FGrFd_Q-YE72EZeFoPPsovNC1KKEcJnJxpnZpZxceXIwL2kiMCSnVZCYjNJ8Me58TmG3dkrP58js6MQFEtA7NCqAi_V38KWl_ZtOR4NAU6BTO4SEzp1XD3ygav0BKlqmxiT6-4sHkDWvIhX4Yq.jpg",
        "/certification/cyber security/RhbUUHqaIdBpmcl1t3vXYrviMTLRR6HPD-xyeCkXT8TRh8gjJcOZUC028vlNGFXY3ydlNas9M43rr_RQQXUpDhJhEk1H4r0o-9zWThkoVGKTcDR-2qD8zBdHMA99jlw8rKTWa5Y0hY3N-7FYh8S.jpg"
    ],
    "graphic-design": [
        "/certification/graphic design/EDFpMFN-QbdHC-wG-dI0T-JMt3VngeMuCxC0XmX24C-v3xuj1EQh41dv-_QLHh_YKZIL_X1kif-KvDrSyF2q46Tr1OEMsLKLoXOXieunjZa47dHcrhPp-PbXH362jegXptRnwn9rjSxJYUwXMwP.jpg",
        "/certification/graphic design/EzMqaSXp923X6ubs-mCarOzIws9O5hK-lAzUYXgQYENoPHsWSZna5A_01Fx6K1cfo4wRRRQxo9FncsOeKVyDAoyaO_iQRmASLmnegXt1JI-DxLic3FQ8mOCfP9Ehn7xhDnwYF81GNOOrsGyv8-.jpg",
        "/certification/graphic design/IgRMfP_94iNVOv8Z9QSei44JEQNMmicvQnUcoZa1lvU6hc6Iul-KEXFJ666Z79n73CgLP3VOy7tZGetGDe4ru62Z4JuRZ_PN5jp7HyDc4VlCf_MexsYaylqD3AS7zIfHZOovG2V9KIS7K8JL53S.jpg",
        "/certification/graphic design/tp0QcL7BZUe52YWH_xVu4yrNJn-pUjVWccwSM5-r9HiDxUgDUiWGLOhshOD0zy7lRhIPGTeV-1-fQ3sOmvbv-EC10I7NN2hVi5sQ4pYeXVRbCzocxUtqNq3cg50gKPAdadzKvOT7hxf9lZu-H0D.jpg"
    ],
    "data-analytics": [
        "/certification/Data analytics/da.jpg",
        "/certification/Data analytics/KfH3skQRLGoFDn0GW4psSa0YJgGACZQBOb6Ah9wfEoISvgFpHmd3pfkJ4a-YUwkfpHoWI88XQS-rkBP_gneyZQMgpB6Xam_N9wI7xspHI5adpWS92QPEGgSYm8i88aD5R0oYuuGIpe_28BFIQZ1.jpg",
        "/certification/Data analytics/PE-uJpspVwS33eh6vGVD64UO8zFTUReARL2pd3rcPYwLYYz6ONTqLY48jezF4YsBsDZViNpWxPZJecsM2ASCYJzLQ4a14ySOAi4j47fofM2J3YU-9wruPFP-ygS3lf-5LiYUYJx_QArz8wBMCar.jpg"
    ],
    "web-development": [
        "/certification/web development/fTDNhRVcjZqN2K23hYPNoYC8L5z1DQ4X-BLbqcPWQc6_RpDlecAwjv-cG5uQJAkQN1nGOnwjpM4Fz7RJaqSrHfVKfaNTPW9C4IpSFGog-PaUpH7r36gqjaRHrdXE6SOmr2-nTscmkximGLz1cL.jpg",
        "/certification/web development/lcErtkmjItHNvf-MkAEopd-3PCPsE9eEsxq30dEtkBMgSAmtE4QLd86yLLm7pEnf1Fv1HnT9GhU8zOkGHDaV5H7ctWSd5Q4JiNi9ze44ZEB2AE2PptUxI1Bvnl_5_T7DRBEiUrCqylwVICFMbt.jpg",
        "/certification/web development/mP5UKWfeMXIu29-C2EelDUZ_Of2d-AkEtBQBea_LgFJMDBZ0DKz7h5zK8OhR7L8AtyuoZ9mJEsLlsQlUk1x7VcwYNHI0I1PcKFjKQklg5cN_SEAfRstC4j3DaFbcdDkfAVy1wrT9u3MCIcRHr.jpg",
        "/certification/web development/qLKiTxRs_MfcOjgKgH-bTMnTkdo0NjhRv5zjZoICeJXghSxLgRVFQYA2qHCL2KN94BJQnblZ02ktWoA1VwGnseAboHl7C6EQxBrtspQ3QxrIPSIJLTdoHM7-dQaBszR-Yg3TgVl5w58izTOiOM.jpg"
    ],
    "cloud-computing": [
        "/certification/cloud computing/2cL6UAWU7_yF0h9Rvy2ThCz2oxLkhcDRaFJF0IA99FTKne52pBxsh_Q4pHW-qWRxpUekSMuEAGAkc2MH6Bb0cdFI2kpKgHs0BGmKqWkM0CkCINsrhdpToTuIC41j0gUotYWp0fQA0umzGuIEtG.jpg",
        "/certification/cloud computing/6yskxO3oztVKyuceqDGR0GpqJnQZ-2cem-_yg0luoh-R6JjA6ATbS4yET5FSB21CcF_Q8uflKL4fDniDSoPTL7CD5v13U1USTWSxe7a7onfAGGsXr3V7uHGDvYxoA9FKut8uii8rM6ZZ69HGuj.jpg",
        "/certification/cloud computing/aYQf_JmY4KWxDXcf5ghKXs4nqJ8fHgHhQiqDX9AA_yZLaPL_Aspno_3SfHqs_O6FqO2VpaCbQwubfLtsjP4HxczuNWAFZBldPxq2HnTo5oSd5eqssQnHzh3C5QYbm7esWV9curTBVfFnpEkhVL.jpg",
        "/certification/cloud computing/xM_YdzmQe2BUtJuF417IR9HxNdK0UUm0gx53Md1Hmug3m0Qq0lqB7QCcOPjlsmQTlY8uP7Xd8drHXWIoGWl5ytcq-ahULwF5D1U5PNDy6LFohl9OUcFVKNFIsSAE-JUzKAGEVu3Kc8a5bqkm-DJRs.jpg"
    ],
    "python-full-stack": [
        "/certification/pytgon fullstack/33okb3lmn64qhhsNFROwYpQ4q8nWfrBc5SGlQFcH8r0gf9uXOiFkvu-KO_l5PFP5ZHNBg8-0Y5H277qvzRJGfV2dTUVvBcu-RPDTd_loa1GVbf01bvqwFgcmPJOS-TfFgZXqaQP7oHaqmjgOe.jpg",
        "/certification/pytgon fullstack/lcErtkmjItHNvf-MkAEopd-3PCPsE9eEsxq30dEtkBMgSAmtE4QLd86yLLm7pEnf1Fv1HnT9GhU8zOkGHDaV5H7ctWSd5Q4JiNi9ze44ZEB2AE2PptUxI1Bvnl_5_T7DRBEiUrCqylwVICFMb.jpg",
        "/certification/pytgon fullstack/LJtS0l7X3gyqs9WnTaT3p5Db03ZlAatP1XdFdQY-G8xF4XS8cEJlRZY9sDiVhpcC1_4PYURAEvVyz0_7XOOFq6qGTBCHiLauUIRlbF5BB0xJTupsdDIL8uqIa0HMWslOK52ajdXVHaZRm0NZK.jpg",
        "/certification/pytgon fullstack/pbHeYghyuhQkj19OpQKayXh83NP5pW53lwDR_YYCByxixb1HzckZ7jnclHYxFX9le3mJzT2264ybJLEalCqE0LgDo6Nh65K8xjHsp3fGe2GCL04uZuI2-6IBsqAZubjwFJSk8gTAhkDVWzrWu.jpg",
        "/certification/pytgon fullstack/XIjjL7TxKbN9GeGiwElk1jnf8eZhDzHi8ex9OlGZQLXtxFenR7gvaU5inIrKD5SS5QjMGKXlvJq0YNEV-HlWZbAQm9wObmsy3och3TkoJiA53W5GRpwSAE8cx7dWrmPybFS2gRR2I0dmIpgEC.jpg",
        "/certification/pytgon fullstack/ZsWRupUI5GFFo46muOoAn3eEQArLmwcbPvOQUPrG_z6bV-M5vUN26i8eEbnGqYGB7buDRTi2ZLGL5z9RRdk8r7ii0NXsHQjbgighiY2n6FVIRjkWDNUuIlJmJAtFlV5O0VUZKH_6UlaBPFINEMU9zQnfdtY204.jpg"
    ],
    "dsa": [
        "/certification/dsa/lSdYsTAEftwzEvYxBVTu7Kt5Zi7kFYEJFwxqhWNTHBmeeCM_QJsMWaWEJTQl3lB8vladBC7f3_ltdxbPxu-E9Bwygx_lOGPuo89NuslPKpYrXvbpf1yk0tMle3Ybqh2-MOvr0eUe4CDjpjIlTsBCdXbcW4ywqT.jpg",
        "/certification/dsa/M3XchrqmPsmuWOIR46tLF-kD-b1iVsnlzpaFED67p_Gf7QZuu6QXNjhah40IWRlP_UDCwkbYpRiiGB4L6lHLyn7eNmY3Ixb-WOl7KTLY-FvDAb-3AgD3P7wFgHyIJpNB3bI8EdkOENwr3wEPbZdyHyUrxvU.jpg",
        "/certification/dsa/Uxk6hxZXnisBsMRGzbgUXLQJ5fCppMqpnNBoUJHY-owLufx6PzdAoEfPvJ3mSq2tIpwA5nlNZJTIQd7bLD_zgGVS6Igx7JWcYnMLf0JRJ3br71xtsDdLEXnswy8LghJ536L_gVqTl3iq6KTWBKVNSma-yijT7U.jpg"
    ],
    "digital-marketing": [
        "/certification/Digital marketing/ijAVEpbCz-XzMw6UfrMm4NblkC6sRgGp1rKqhn1EjPuRjldSQKi-C3TgINK-JhvFQEWZNiXqWVoI5xML4r6auZs__hAXOjT9XL_P1HN99B5OUqHSbkO9SyHBUWHYXOGkW52_nXcG4RT6Fes3.jpg",
        "/certification/Digital marketing/VfJ4bHnwDOLHhKbS3pHar2Lr3jNdlfup7lqDvoqXUlqGxIYlNLqVWT596RDLA883YaL3B2os-AWblL_GVQPRC8HRnfVcSZr-y-1QeFh8cHN59IL3Ssi8gl5y-7ftzm3KgPiOhy3iTiz8RYQS.jpg",
        "/certification/Digital marketing/z66xEy-7JsGtpapZO79zTAvuUMGagI-rbk_lX0f4lAYDALWRDpG2cNxhyGdCMlPdlBDwHOhqai4Gp2mA0ptAJt0_3ANyDdG3CTUPOq8Sx9inixNxK39I1fM_Zne9t1MNzGW8p6FoQxpWE8dOjlY.jpg"
    ],
    "data-science": [
        "/certification/Data science/HmxDk7sofSQIOUvnymWgyuUEdLJ7iEVPStwgkxuZ9yYyKEYXS4_yfxJjEbc2MctqJLgzeJSnNDhEVJLx5fBl2TKVhPmXwfPudmZMoJkmggjeDXelZVNUINQHozV_TrW85VFnQa06_oVlJ_0pkqkab.jpg",
        "/certification/Data science/nwq-z_QGF0J7NO-pv_RfJ6lFGp6_eWUe3BbO8XUNb9sOS3oHQuV1IM0d0nmxEjLPl4TIJ7BgxRYsKHEdveyHJdyT9eTEta-gwCbjBz21UYbvPkAx3v_kevedajSl-98vynmU0nshhCrEynxHsgtDt.jpg",
        "/certification/Data science/o9PiGh5AL69SCOuAHnWybS1YbozFf5KmpJI3aZJ8fCfrR_Cnt1p7n70qSZc_Aos9EiuBpgneThegKDwYHY-lrOSELJPIKTgoA1tnPSSNTU1scrWioUBHaklPxSaDCJaY-SUDCIuWwwCWEwENDnI.jpg"
    ],
    "devops": [
        "/certification/Devops/Ge3RceNeftbd4SgB0hgS9okwpvM2BewGtZOoHml_p4MW7O4bQpifGkUn7dxbKYC9kA59FwFdX1L8TqGw6AQGAXgR_bc9CDYUhJsHcCB2Xa8gI15idVeeSQifac0EAII09-Swjyq1gkAaflve8WlZW8IEVRi.jpg",
        "/certification/Devops/GoGgXkS9NrPtqDdlJ53HEc6t82rFviVUcay7nowFAxXxys1UwtlpjycARCD684RWSmQPpQcnseeaiMSBgatHQ0Cv99Y--fMsKnX7FFzTd4hHGuRKxccZRuHZ_WmkQGBvVVUrQB2ym6LQG-zwrf9uWTtlqa4.jpg",
        "/certification/Devops/IVsFRB6uA0b5k8919km_y-mRt6PR9JKVOMwCDh0AVGupX7Ebavk17KUbgdaznZj3Aa54nWANdyUfQTussBOYtq1ZLIs26uDHQpxMHHdXztuQxovKQM8bTBSnagNGcvzL7MlKbyjYdS7Yrn_tcWu0cdHo11d.jpg",
        "/certification/Devops/URwhgC7rq7-c8syqTyE1xldV270MBDrZE7KiymTeCIVrXz5uzWZuN7e77lCKcLyfAhUhvFOOiXP5Youxg288zqEXq8nfjWtaDxkK0Aw6IQ8cV7ePfgDp1YQ4Mr2GFu_dAFuQAQxJHM0gflNQpPM.jpg",
        "/certification/Devops/Zhqrag2sSEXP52AbART12e5h4iNPW3dfYToFPW2N82OPImWqnhDQ8oV3XB3u24VP67QuUC_GQHWkt5BghKf4-1cBjA10VQ_ThLDDMw0zcdkvRWeEiUPgFXWyQdEquo8FaIvIhclu95ciXcVlMByX2uTdozI.jpg"
    ]
};
export default CERTIFICATION_IMAGES;
