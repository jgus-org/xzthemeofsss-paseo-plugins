{
  description = "Throwaway: this branch as a consumer-shaped plugin package. Not for upstream.";

  inputs = { };

  outputs =
    { self }:
    {
      packages = {
        aarch64-linux.default = self;
        x86_64-linux.default = self;
      };
    };
}
