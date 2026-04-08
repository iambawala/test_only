// Common function (ye baar-baar repeat ho raha tha)
function showMainPage(boxId) {

    document.getElementById("index_page").style.display = "none";
    document.getElementById("mobiles_page").style.display = "block";
    document.getElementById("mp_nav_bar").style.display = "block";

    if (boxId) {
        document.getElementById(boxId).style.display = "block";
    }
}

 
// Collection
function collection() {
    document.getElementById("fashion_cllctn").style.display = "block";
}


// Categories (ab sirf 1 line me kaam) // you click on products's catagory
function mobiles() {
    showMainPage("mobile_box");
}

function mens() {
    showMainPage("mbottomwear_box");
}

function womens() {
    showMainPage("wtopwear_box");
}

function laptops() {
    showMainPage("laptop_box");
}

function furnitures() {
    showMainPage("frntre_box");
}




// when you click on product

        function product_detail_page2(pageid, pname, price, discount_price, discount, star_rating, rating, image) {

            document.getElementById(pageid).style.display = "none";
            document.getElementById("mobile_page2").style.display = "block";

            document.getElementById("mobp2_ls_img").src = image;
            document.getElementById("mobp2_rs_name").innerHTML = pname;
            document.getElementById("mobp2_rs_line4_wrd1_total_price").innerHTML = price;
            document.getElementById("mobp2_rs_line4_wrd2_dicnt_price").innerHTML = discount_price;
            document.getElementById("mobp2_rs_line4_wrd3_dicnt").innerHTML = discount;
            document.getElementById("mobp2_rs_line2_word").innerHTML = star_rating;
            document.getElementById("mobp2_rs_line2_rwords").innerHTML = rating;

            document.getElementById("atc_lf_cb1_ls_img").src = image;
            document.getElementById("atc_lf_cb1_rs_pname").innerHTML = pname;
            document.getElementById("atc_lf_cb1_rs_lessprice").innerHTML = discount_price;
            document.getElementById("atc_lf_cb1_rs_discountprice").innerHTML = price;
            document.getElementById("atc_lf_cb1_rs_discount").innerHTML = discount;


            document.getElementById("atc_rb_price_wrd2").innerHTML = discount_price;
            document.getElementById("atc_rb_discnt_wrd2").innerHTML = parseInt(discount_price - price);

            var price = parseInt(document.getElementById("atc_rb_price_wrd2").innerHTML - document.getElementById("atc_rb_discnt_wrd2").innerHTML);
            document.getElementById("atc_rb_total_amnt_wrd2").innerHTML = parseInt(price + 3);

            document.getElementById("atc_rb_saving_wrd2").innerHTML = parseInt(document.getElementById("atc_rb_discnt_wrd2").innerHTML - document.getElementById("atc_rb_pltfrm_fee_wrd2").innerHTML)


            document.getElementById("ip_line2_wrd3").innerHTML = pname;
            document.getElementById("ip_line6_wrd3").innerHTML = discount_price;
            document.getElementById("ip_line7_wrd3").innerHTML = parseInt(discount_price + price);
            document.getElementById("ip_line8_wrd3").innerHTML = price;

        }

// when u click on add to cart
        function cart() {
            document.getElementById("mobile_page2").style.display = "none";
            document.getElementById("add_to_cart_page").style.display = "block";

        }

        /*this is add or less cart function*/
        function add() {
            var oldqty =  parseInt( document.getElementById("atc_lf_cb3_box2").innerHTML);
           var  addqty = oldqty+1; 

           document.getElementById("atc_lf_cb3_box2").innerHTML=addqty;

        }

        function subtract() {
            var oldqty =  parseInt( document.getElementById("atc_lf_cb3_box2").innerHTML);
           var  addqty = oldqty-1; 

           document.getElementById("atc_lf_cb3_box2").innerHTML=addqty;
        }

        function details() {
            document.getElementById("index_page").style.display = "none";
            document.getElementById("mobiles_page").style.display = "block";
            document.getElementById("mp_nav_bar").style.display = "block";
            document.getElementById("add_to_cart_page").style.display = "none";
            document.getElementById("product_details").style.display = "block";
        }

        function invoice() {
            document.getElementById("index_page").style.display = "none";
            document.getElementById("mobiles_page").style.display = "block";
            document.getElementById("mp_nav_bar").style.display = "block";
            document.getElementById("product_details").style.display = "none";
            document.getElementById("invoice_page").style.display = "block";

            
            document.getElementById("ip_line1_wrd3").innerHTML = document.getElementById("pd_line1_wrd2").value;
            document.getElementById("ip_line3_wrd3").innerHTML = document.getElementById("pd_line2_wrd2").value;
            document.getElementById("ip_line4_wrd3").innerHTML = document.getElementById("pd_line3_wrd2").value;
            document.getElementById("ip_line5_wrd3").innerHTML = document.getElementById("pd_line4_wrd2").value;
        }