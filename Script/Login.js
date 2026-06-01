function Login() {

    var data = {
        Username: $('#txtusername').val(),
        Password: $('#txtpassword').val()
    };
    $.ajax({

        type: "POST",
        url: "https://localhost:7014/api/Default/login",
        contentType: "application/json",
        data: JSON.stringify(data),
        success: function (response) {

            if (response.isSucess == true || response.IsSucess == true) {

                // Store Token

                localStorage.setItem("jwttoken",response.token || response.Token);

                
                window.location.href = "Default.aspx";
            }
            else {

                alert(response.message || response.Message);
            }
        },

        error: function () {

            alert("Login Failed");
        }
    });
}