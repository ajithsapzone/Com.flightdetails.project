sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device"
],
    function (JSONModel, Device) {
        "use strict";

        return {
            /**
             * Provides runtime information for the device the UI5 app is running on as a JSONModel.
             * @returns {sap.ui.model.json.JSONModel} The device model.
             */
            createDeviceModel: function () {
                var oModel = new JSONModel(Device);
                oModel.setDefaultBindingMode("OneWay");
                return oModel;
            },
            
            formsetdata: function () {
                let oFormData = {
                    "Companysetname": [
                        {
                            "Name": "Keyush India Private Ltd",
                            "Key": "KEYUSH001",
                            "Icon": "sap-icon://paper-plane"
                        },
                        {
                            "Name": "Ensetu Solution",
                            "Key": "ENSETU001",
                            "Icon": "sap-icon://add-document"
                        },
                        {
                            "Name": "India Private Ltd",
                            "Key": "INDIA001",
                            "Icon": "sap-icon://add"
                        },
                        {
                            "Name": "TATA Consultancy Services",
                            "Key": "TATA001",
                            "Icon": "sap-icon://lightbulb"
                        },
                    ]
                }
                return oFormData;
            }
        };

    });