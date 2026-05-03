
    var Delete = function (id) {
        layer.confirm('你确定要删除吗？', {
            skin: 'my_skin',
            btn: ['取消', '确认删除'] //按钮
        }, function (index) {
            layer.close(index);
        }, function () {
            $.post("/QrCode/DeleteQrCodel",
                {
                    id: id
                }, function (data) {
                    if (data.result == 'success') {

                        layer.msg("删除成功!", {
                            time: 1000
                        }, function () {
                            location.reload();
                        })
                    }
                    else {
                        layer.msg(data.error)
                    }
                });
        });
    }
        var Putaway = function (id) {
        layer.confirm('你确定要上架吗？', {
            skin: 'my_skin',
            btn: ['取消', '确认'] //按钮
        }, function (index) {
            layer.close(index);
        }, function () {
            $.post("/QrCode/QrCodelPutaway",
                { id: id }, function (data) {
                    if (data.result == 'success') {

                        layer.msg("上架成功!", {
                            time: 1000
                        }, function () {
                            location.reload();
                        })
                    }
                    else {
                        layer.msg(data.error)
                    }
                });
        });
    }

        var Unshelve = function (id) {
        layer.confirm('你确定要下架吗？', {
            skin: 'my_skin',
            btn: ['取消', '确认'] //按钮
        }, function (index) {
            layer.close(index);
        }, function () {
            $.post("/QrCode/QrCodeSoldOut",
                { id: id }, function (data) {
                    if (data.result == 'success') {

                        layer.msg("下架成功!", {
                            time: 1000
                        }, function () {
                            location.reload();
                        })
                    }
                    else {
                        layer.msg(data.error)
                    }
                });
        });
    }


        var QrCodelAmountUnshelve = function (id ) {
            layer.confirm('你确定要下架吗？', {
                skin: 'my_skin',
                btn: ['取消', '确认'] //按钮
            }, function (index) {
                layer.close(index);
            }, function () {
                $.post("/QrCode/QrCodeAmountSoldOut",
                    { id: id }, function (data) {
                        if (data.result == 'success') {

                            layer.msg("下架成功!", {
                                time: 1000
                            }, function () {
                                location.reload();
                            })
                        }
                        else {
                            layer.msg(data.error)
                        }
                    });
            });
        }

        var QrCodelAmountPutaway = function (id ) {
            layer.confirm('你确定要上架吗？', {
                skin: 'my_skin',
                btn: ['取消', '确认'] //按钮
            }, function (index) {
                layer.close(index);
            }, function () {
                $.post("/QrCode/QrCodelAmountPutaway",
                    { id: id }, function (data) {
                        if (data.result == 'success') {

                            layer.msg("上架成功!", {
                                time: 1000
                            }, function () {
                                location.reload();
                            })
                        }
                        else {
                            layer.msg(data.error)
                        }
                    });
            });
        }

        var DeleteQrCodelAmount = function (id) {
            layer.confirm('你确定要删除吗？', {
                skin: 'my_skin',
                btn: ['取消', '确认删除'] //按钮
            }, function (index) {
                layer.close(index);
            }, function () {
                $.post("/QrCode/DeleteQrCodelAmount",
                    { id: id }, function (data) {
                        if (data.result == 'success') {

                            layer.msg("删除成功!", {
                                time: 1000
                            }, function () {
                                location.reload();
                            })
                        }
                        else {
                            layer.msg(data.error)
                        }
                    });
            });
        }
