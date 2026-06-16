"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientStatus = exports.ClientType = void 0;
var ClientType;
(function (ClientType) {
    ClientType["REGULAR"] = "Regular";
    ClientType["CORPORATE"] = "Corporate";
    ClientType["VIP"] = "VIP";
})(ClientType || (exports.ClientType = ClientType = {}));
var ClientStatus;
(function (ClientStatus) {
    ClientStatus["ACTIVE"] = "Active";
    ClientStatus["INACTIVE"] = "Inactive";
})(ClientStatus || (exports.ClientStatus = ClientStatus = {}));
