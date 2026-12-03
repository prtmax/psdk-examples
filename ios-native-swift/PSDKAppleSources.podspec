Pod::Spec.new do |s|
  s.name = 'PSDKAppleSources'
  s.version = '0.0.1'
  s.summary = 'Pinned PSDK source checkout for the Apple examples.'
  s.homepage = 'https://github.com/prtmax/psdk'
  s.author = 'prtmax'
  s.license = { :type => 'Unspecified', :text => 'Refer to the upstream PSDK repository.' }
  s.source = { :git => 'https://github.com/prtmax/psdk.git',
               :commit => '79f6632bcf5f1a2b2a69bc862201746a67711c15' }
  s.ios.deployment_target = '9.0'
  # Xcode builds the original package and framework targets from this tree.
  s.preserve_paths = 'swift', 'objectivec'
end
