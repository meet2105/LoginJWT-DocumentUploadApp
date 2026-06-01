<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="Default.aspx.cs" Inherits="Prishusoft_App.Default" %>

<!DOCTYPE html>
<script src="Script/Default.js"></script>
<script src="Script/jquery-3.7.1.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery-validate/1.19.5/jquery.validate.min.js"></script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.3.1/dist/css/bootstrap.min.css" integrity="sha384-ggOyR0iXCbMQv3Xipma34MD+dH/1fQ784/j6cY/iJTQUOhcWr7x9JvoRxT2MZw1T" crossorigin="anonymous">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
    <title>Prishu soft Practical</title>
    <script>
        $(document).ready(function () {
            var token = localStorage.getItem("jwttoken");
            if (token == null || token == "") {
                window.location.href = "Login.aspx";
                return;
            }

            Designation_Initialize();
            // this is for get all data
            getall();
            $.validator.addMethod("phone", function (value, element) {
                return this.optional(element) ||
                    /^(\+1\s?)?(\(?\d{3}\)?[\s.-]?)?\d{3}[\s.-]?\d{4}$/.test(value);
            }, "Please enter a valid phone number.");
            // this is for validation 
            $('#employeeform').validate({
                rules: {
                    txtfirstname: {
                        required: true,
                    },
                    txtemail: {
                        required: true,
                        email: true
                    },
                    ddldesignation: {
                        required: true,
                    },
                    ddldesignationgrade: {
                        required: true,
                    },
                    txtphonenumber: {
                        phone: true
                    },
                },
                messages: {
                    txtfirstname: {
                        required: "Please Enter a First Name.",
                    },
                    txtemail: {
                        required: "Please Enter a Email.",
                    },
                    ddldesignation: {
                        required: "Please select Designation .",
                    },
                    ddldesignationgrade: {
                        required: "Please select Designation Grade.",
                    }
                },
                submitHandler: function (form) {
                    save();
                }
            });
        });
    </script>
    <style>
        table {
            width: 50%;
            border-collapse: collapse;
            margin: 20px 0;
        }

        th, td {
            border: 1px solid #333;
            padding: 8px 12px;
            text-align: left;
        }

        th {
            background-color: #f2f2f2;
        }
    </style>
</head>
<body>
    <form id="employeeform">
        <div class="container">
            <div class="row"></div>
            <div class="row" style="margin-top: 20px; margin-left: 400px;">
                <p><b>Enter Employee Details</b></p>
            </div>
            <div class="row form-group">
                <div class="col-sm-2">
                    <label for="txtfirstname">Firstname :</label>
                </div>
                <div class="col-sm-4">
                    <input type="text" id="txtfirstname" name="txtfirstname" class="form-control" maxlength="100" onpaste="return false" required />
                </div>
                <div class="col-sm-2">
                    <label for="txtlastname">Last Name :</label>
                </div>
                <div class="col-sm-4">
                    <input type="text" id="txtlastname" name="txtlastname" class="form-control" maxlength="100" onpaste="return false" />
                </div>
            </div>

            <div class="row form-group">
                <div class="col-sm-2">
                    <label for="txtemail">Email Address :</label>
                </div>
                <div class="col-sm-4">
                    <input type="email" id="txtemail" name="txtemail" class="form-control" maxlength="100" onpaste="return false" required />
                </div>
                <div class="col-sm-2">
                    <label for="txtphonenumber">Phone Number :</label>
                </div>
                <div class="col-sm-4">
                    <input type="text" id="txtphonenumber" name="txtphonenumber" onkeypress="return numOnly(event);" class="form-control" maxlength="10" onpaste="return false" />
                </div>
            </div>

            <div class="row form-group">
                <div class="col-sm-2">
                    <label for="ddldesignation">Designation :</label>
                </div>
                <div class="col-sm-4">
                    <select id="ddldesignation" name="ddldesignation" title="" onchange="DesignationGrade_Initialize();" class="form-control" aria-readonly="true">
                        <option>--Select--</option>
                    </select>
                </div>
                <div class="col-sm-2">
                    <label for="ddldesignationgrade">Designation Grade :</label>
                </div>
                <div class="col-sm-4">
                    <select id="ddldesignationgrade" name="ddldesignationgrade" title="" class="form-control" aria-readonly="true">
                        <option>--Select--</option>
                    </select>
                </div>
            </div>

            <div class="row form-group">
                <div class="col-sm-2">
                    <label for="filedocument">Document :</label>
                </div>

                <div class="col-sm-4">
                    <input type="file" id="filedocument" name="filedocument" class="form-control" />
                </div>

                <div class="col-sm-2">
                    <label>Existing Document :</label>
                </div>
                <div class="col-sm-4">
                    <span id="existingdocument"></span>
                </div>
            </div>

            <div class="row form-group">
                <div class="col-sm-6"></div>
                <input type="submit" id="btnsave" class="btn btn-success" value="save" />
            </div>
            <div>
                <table id="employeeTable" class="mx-auto">
                    <tbody>
                    </tbody>
                </table>
            </div>



        </div>
    </form>
</body>
</html>
<input type="hidden" id="hdid" value="0" />