Page({
  data: {
    sceneState: "loading",
    license: "ac25163c5062bfa1c18da02b0041aa750d3c46c564cb3a27a8cf511258822e7202b00694ccc5bcee66d743d68f71bd5ecf1540ca68d337d40fc71d744a358ced" // 使用license 去除水印
  },
  showScanFrame() {
    this.setData({ sceneState: "scanning" });
  },
  onTracked() {
    this.setData({ sceneState: "tracked" });
  },
  onSceneError() {
    if (this.data.sceneState === "loading") {
      this.setData({ sceneState: "error" });
    }
  }
});
