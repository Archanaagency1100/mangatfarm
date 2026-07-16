<?php 
if((isset($_POST['name']))&&(isset($_POST['subject'])&&$_POST['email']!="")&&(isset($_POST['message']))){ 
    $to = 'info@mangatfarms.com';
    $subject = 'Mangat Farms Enquiry Form';
    $message = '
        <html>
            <head>
                <title>Mangat Farms Enquiry Form</title>
            </head>
            <body>
                <p><b>Mangat Farms Contact Form</b> <br><br></p> 
                <p><b>Name:</b> '.$_POST['name'].'</p>    
                <p><b>Email:</b> '.$_POST['email'].'</p>
                <p><b>Subject:</b> '.$_POST['subject'].'</p>   
                <p><b>Message:</b> '.$_POST['message'].'</p> 
            </body>
        </html>'; 
  $headers  = "Content-type: text/html; charset=utf-8 \r\n"; 
$headers .= "From: Mangat Farms <info@mangatfarms.com>\r\n";
mail($to, $subject, $message, $headers);
  
    echo json_encode(array('status' => 'Thankyou!!! your form has been send.'));
  }
  else {
    echo json_encode(array('status' => 'Please try again'));
  }
?>



