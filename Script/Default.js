var tmpdesignationgradeid = 0;

// Ajax call
function Doajaxcall(ApiUrl, parameter, apifunc, datatype, data, type, callback, callasync) {

    var apifullurl = "https://localhost:7014/";
    $.ajax({
        "method": type,
        "url": apifullurl + "api/" + ApiUrl + "/" + apifunc + parameter,
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("jwttoken")
        },
        dataType: datatype,
        data: JSON.stringify(data),
        async: callasync,
        success: function (data, message, xhr) {

            var jsonData = data;
            if (jsonData.IsSucess) {
                eval(callback + '(jsonData.ResponseData, jsonData.Message)');
            }
            else {
            }
        },
        error: function (xhr, message, errorThrown) {
            if (xhr.readyState == '4' && xhr.status == 401 && xhr.statusText == 'error') {

            }
            else {
                alert("error", "Error:" + errorThrown + " and " + xhr + " and " + message, "");

            }
        }
    });
}

// this is for retrive all data
function getall() {

    var data = {
    }
    Doajaxcall("Default", "", "getall", "json", data, "GET", "getall_success", true);
}
function getall_success(data, message) {
    debugger;
    data = JSON.parse(data);

    var str = '<table width="1000px" id="table5" cellspacing="1" cellpadding="2" border="1"><tbody>';
    str += '<tr><td align="center" style="background-color: Gray;" colspan="11"><strong class="d-flex justify-content-center">Assign Task Data</strong></td></tr>';
    str += '<tr><td><b>First Name</b></td><td><b>Email Address</b></td><td><b>Designation</b></td><td><b>Designation Grade</b></td><td><b>Download</b></td><td><b>Edit</b></td><td><b>Delete</b></td></tr>';
    if (data.length > 0) {
        for (var i = 0; i < data.length; i++) {
            
            str += '<tr>';
            str += '<td>' + data[i].Firstname + '</td>';
            str += '<td>' + data[i].EmailAddress + '</td>';
            str += '<td>' + data[i].DesignationName + '</td>';
            str += '<td>' + data[i].Gradename + '</td>';
            str += '<td>';
            if (data[i].FilePath != null && data[i].FilePath != "") {
                str += '<a target="_blank" href="https://localhost:7014'+ data[i].FilePath + '">Download</a>';
            }
            str += '</td>';
            str += '<td><a onclick="Edit(' + data[i].Id + ')" href="javascript:void(0)">Edit</a></td>';
            str += '<td><a onclick="Delete(' + data[i].Id + ')" href="javascript:void(0)">Delete</a></td>';
            str += '</tr>';
        }
    } else {
        str += '<tr>';
        str += '<td colspan="6">' + "No Record Found !" + '</td></tr>';
    }
    str += '</tbody></table>';
    $('#employeeTable').html(str);
}


function Designation_Initialize() {
    debugger;
    //bind drop down 

    var data = {
        Param1: "1"
    };
    Doajaxcall("Default", "", "loaddropdown", "json", data, "POST", "Designation_Initialize_Success", false);
}
function Designation_Initialize_Success(data, message) {
    debugger;
    data = JSON.parse(data);
    $('#ddldesignation').empty();
    $('#ddldesignation').append($('<option>', { value: "", text: '--Select--' }));
    if (data.length != 0) {
        var ddldesignation = document.getElementById("ddldesignation");
        for (var i = 0; i < data.length; i++) {
            ddldesignation.options[ddldesignation.length] = new Option(data[i].FieldValue, data[i].FieldName);
        }
    }
}

function DesignationGrade_Initialize() {
    debugger;
    //bind drop down 
    if ($('#ddldesignation').val() != null && $('#ddldesignation').val() != '' && $('#ddldesignation').val() != undefined) {
        var data = {
            Param1: "2",
            Param2: $('#ddldesignation').val()
        };
        Doajaxcall("Default", "", "loaddropdown", "json", data, "POST", "DesignationGrade_Initialize_Success", false);
    } else {
        alert("Please select Designation.");
    }
}
function DesignationGrade_Initialize_Success(data, message) {
    debugger;
    data = JSON.parse(data);
    $('#ddldesignationgrade').empty();
    $('#ddldesignationgrade').append($('<option>', { value: "", text: '--Select--' }));
    if (data.length != 0) {
        var ddldesignationgrade = document.getElementById("ddldesignationgrade");
        for (var i = 0; i < data.length; i++) {
            ddldesignationgrade.options[ddldesignationgrade.length] = new Option(data[i].FieldValue, data[i].FieldName);
        }
    }
    if (tmpdesignationgradeid != 0) {
        $('#ddldesignationgrade').val(tmpdesignationgradeid);
        tmpdesignationgradeid = 0;
    }
}

// this is for save data

function save() {

    var formData = new FormData();

    formData.append("Id", $('#hdid').val());

    formData.append("Firstname", $('#txtfirstname').val());

    formData.append("Lastname",$('#txtlastname').val());

    formData.append("EmailAddress",$('#txtemail').val());

    formData.append("Phonenumber",$('#txtphonenumber').val());

    formData.append("DesignationIdRef",$('#ddldesignation').val());

    formData.append("GradeIdref",$('#ddldesignationgrade').val());

    var file =$('#filedocument')[0].files[0];

    if (file != undefined) {
        formData.append("File", file);
    }

    $.ajax({

        url:"https://localhost:7014/api/Default/Insertupdate",
        type: "POST",
        data: formData,
        processData: false,
        contentType: false,
        success: function (response) {
            alert(response.Message);
            clearallfield();
            getall();
        },

        error: function (xhr) {
            alert("Error");
        }
    });
}

//function save() {

//    debugger;
//    var file = $('#filedocument')[0].files[0];
//    var documentData = null;
//    if (file != undefined) {
//        documentData = {
//            DocumentId: 0,
//            DocumentName: file.name,
//            FileName: file.name,
//            FilePath: "/Uploads/" + file.name,
//            FileType: file.type,
//            FileSize: file.size
//        };
//    }

//    var data = {
//        Id: $('#hdid').val(),
//        Firstname: $('#txtfirstname').val(),
//        Lastname: $('#txtlastname').val(),
//        EmailAddress: $('#txtemail').val(),
//        Phonenumber: $('#txtphonenumber').val(),
//        DesignationIdRef: parseInt($('#ddldesignation').val()),
//        GradeIdref: parseInt($('#ddldesignationgrade').val()),
//        Document: documentData
//    }
//    Doajaxcall("Default", "", "Insertupdate", "json", data, "POST", "save_success", true);
//}
function save_success(data, message) {
    debugger;
    alert(message);
    clearallfield();
    getall();
}

// this is for edit data
function Edit(id) {
    debugger;
    var data = {
        Param1: id.toString()
    }
    Doajaxcall("Default", "", "getbyid", "json", data, "POST", "edit_success", "");
}
function edit_success(data, message) {
    debugger;
    $('#hdid').val(data.Id);
    $('#txtfirstname').val(data.Firstname);
    $('#txtlastname').val(data.Lastname);
    $('#txtemail').val(data.EmailAddress);
    $('#txtphonenumber').val(data.Phonenumber);
    $('#ddldesignation').val(data.DesignationIdRef);

    tmpdesignationgradeid = data.GradeIdref;
    $('#ddldesignation').trigger('change');

    if (data.Document != null) {
        $('#existingdocument').html(
            '<a target="_blank" href="https://localhost:7014' + data.Document.FilePath +'">' + data.Document.FileName +'</a>'
        );
    }
    else {
        $('#existingdocument').html('No Document');

    }
}


function Delete(id) {
    var data = {
        Param1: id.toString()
    }
    Doajaxcall("Default", "", "delete", "json", data, "POST", "delete_success", "");
}
function delete_success(data, message) {
    alert(message);
    clearallfield();
    getall();

}

function clearallfield() {
    $('#hdid').val('0');
    $('#txtfirstname').val('');
    $('#txtlastname').val('');
    $('#txtemail').val('');
    $('#txtphonenumber').val('');
    $('#ddldesignation').val('');
    $('#ddldesignationgrade').val('');
    $('#filedocument').val('');
    $('#existingdocument').html('');
}
function Logout() {
    localStorage.removeItem("jwttoken");
    window.location.href = "Login.aspx";
}
function numOnly(evt) {

    var charCode = (evt.which) ? evt.which : key;
    if (charCode <= 13 || evt.key == "40" || evt.key == "9" || evt.key == "46" || evt.key == "37" || evt.key == "39") {
        return true;
    }
    else {
        var keyChar = String.fromCharCode(charCode);
        var re = /[0-9.]/
        return re.test(keyChar);
    }
}