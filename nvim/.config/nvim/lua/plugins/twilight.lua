return {
  "folke/twilight.nvim",
  opts = {
    treesitter = false,
  },
  config = function(_, opts)
    require("twilight").setup(opts)
    vim.api.nvim_create_autocmd({ "BufEnter", "BufWinEnter" }, {
      pattern = "*",
      callback = function()
        -- Only enable on normal file or empty buffers, skip sidebars/popups
        if vim.bo.buftype == "" then
          vim.cmd("TwilightEnable")
        end
      end,
    })
  end,
}
