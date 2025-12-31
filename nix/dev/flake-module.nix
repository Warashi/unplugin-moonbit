{ inputs, ... }:
{
  imports = [
    # keep-sorted start
    inputs.devshell.flakeModule
    inputs.git-hooks.flakeModule
    inputs.treefmt-nix.flakeModule
    # keep-sorted end
  ];
  perSystem =
    {
      config,
      pkgs,
      system,
      ...
    }:
    {
      pre-commit = {
        check.enable = true;
        settings = {
          src = ../../.;
          hooks = {
            actionlint.enable = false;
            treefmt.enable = true;
          };
        };
      };

      treefmt = {
        projectRootFile = "flake.nix";
        programs = {
          # keep-sorted start
          keep-sorted.enable = true;
          nixfmt.enable = true;
          pinact.enable = true;
          shellcheck.enable = true;
          # keep-sorted end
        };
      };

      devshells.default = {
        devshell = {
          packages = with pkgs; [
            pnpm
          ];
          startup = {
            pre-commit = {
              text = config.pre-commit.installationScript;
            };
          };
        };
      };
    };
}
