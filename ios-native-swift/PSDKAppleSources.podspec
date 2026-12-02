Pod::Spec.new do |s|
  s.name = 'PSDKAppleSources'
  s.version = '0.0.1'
  s.summary = 'Pinned PSDK source checkout for the Apple examples.'
  s.homepage = 'https://github.com/prtmax/psdk'
  s.author = 'prtmax'
  s.license = { :type => 'Unspecified', :text => 'Refer to the upstream PSDK repository.' }
  s.source = { :git => 'https://github.com/prtmax/psdk.git',
               :commit => '34d518b6edd718c60b17e1bb77e736b245d7291e' }
  s.ios.deployment_target = '9.0'
  # Xcode builds the original package and framework targets from this tree.
  s.preserve_paths = 'swift', 'objectivec'
end
