sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/json/JSONModel",
    "com/flight/info/fioriui5demo/model/models"

], (Controller, MessageToast, MessageBox, Filter, FilterOperator, JSONModel, models) => {
    "use strict";

    return Controller.extend("com.flight.info.fioriui5demo.controller.Flight", {
        onInit: function () {
            this.getresourcemodel = this.getOwnerComponent().getModel("i18n").getResourceBundle();
            this.odataModel = this.getOwnerComponent().getModel();

            var oJsonModel = new JSONModel();
            this.getView().setModel(oJsonModel, "flightDetails");

            var OMasterdata = new JSONModel();
            this.getView().setModel(OMasterdata, "Masterdata");

            var oFilterModel = new JSONModel();
            this.getView().setModel(oFilterModel, "formData");

            var Localmodel = {
                Jsonsample: {
                    Empid: "KEY001",
                    Empname: "Ajith Kumar",
                    Empaddress: "Madurai",
                    MobNo: "872329812"
                },
                Companydata: {
                    Companyid: "KEYUSH001",
                    Companyname: "Keyush India Private Ltd",
                    Companyaddress: "Mumbai",
                    Companyid1: "ENSETU001",
                    Companyname1: "Ensetu Solution",
                    Companyaddress1: "Bangalore",
                    Companyid2: "INDIA001",
                    Companyname2: "India Private Ltd",
                    Companyaddress2: "Madurai",
                    Companyid3: "TATA001",
                    Companyname3: "TATA Consultancy Services",
                    Companyaddress3: "Pune"
                }
            }

            this.getView().getModel("flightDetails").setData(Localmodel);

            var InterModel = {
                Interdata: {
                    Interid: "KEYINT001",
                    Intername: "Boominathan",
                    Interaddress: "Bangalore",
                    MobNo: "872329812"
                }
            }

            this.getView().getModel("Masterdata").setData(InterModel);

             var oFormModel = models.formsetdata();
             this.getView().getModel("formData").setData(oFormModel);


        },
        onacceptbtnPress: function () {
            //  this.getView().byId("progress").setPercentValue(50);
            sap.m.MessageToast.show(this.getresourcemodel.getText("acceptButtonmessage"), {
                duration: 2000,
                width: "15em",
                my: "Center bottom",
                at: "Center bottom",

            });
            this.getView().getModel("flightDetails").getData();
            //this.getView().getModel(refresh).refresh(true);
        },
        onrejectbtnPress: function () {
            MessageToast.show(this.getresourcemodel.getText("rejectButtonmessage"), {
                duration: 2000,
                width: "15em",
                my: "Center bottom",
                at: "Center bottom",
            });
        },
        oncomingSoonbtnPress: function () {
            MessageToast.show(this.getresourcemodel.getText("comingSoonButtonmessage"), {
                duration: 2000,
                width: "15em",
                my: "Center bottom",
                at: "Center bottom",
            });
        },
        onPressSave: function () {
            if (this.getView().getModel("flightDetails").getData().Companydata.Companyname) {
                MessageBox.success(this.getresourcemodel.getText("saveButtonmessage"), {
                    //      duration: 2000,
                });
            } else {
                MessageBox.error(this.getresourcemodel.getText("ErrorButtonmessage"), {
                    //    duration: 2000,
                });
            }
        },
        onPressback: function () {
            this.getView().byId("_IDGenToolbar");
        },

        onSelectionChange: function (oEvent) {
            this.oSmartVariantManagement.currentVariantSetModified(true);
            this.oFilterBar.fireFilterChange(oEvent);
        },

        onSearch: function () {
            var aTableFilters = this.oFilterBar.getFilterGroupItems().reduce(function (aResult, oFilterGroupItem) {
                var oControl = oFilterGroupItem.getControl(),
                    aSelectedKeys = oControl.getSelectedKeys(),
                    aFilters = aSelectedKeys.map(function (sSelectedKey) {
                        return new Filter({
                            path: oFilterGroupItem.getName(),
                            operator: FilterOperator.Contains,
                            value1: sSelectedKey
                        });
                    });

                if (aSelectedKeys.length > 0) {
                    aResult.push(new Filter({
                        filters: aFilters,
                        and: false
                    }));
                }

                return aResult;
            }, []);

            this.oTable.getBinding("table").filter(aTableFilters);
            this.oTable.setShowOverlay(false);
        },

        onFilterChange: function () {
            this._updateLabelsAndTable();
        },
    });
});